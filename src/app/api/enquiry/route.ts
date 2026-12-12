/**
 * POST /api/enquiry — receives the enquiry / site-visit / brochure form.
 * Delivers to ENQUIRY_WEBHOOK_URL and/or by email through Resend (see .env.example).
 */
import { z } from "zod";

export const runtime = "nodejs";

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  phone: z.string().regex(/^\+[1-9]\d{7,14}$/, "Invalid phone number"),
  email: z.email().max(120).optional(),
  intent: z.enum(["visit", "brochure", "enquire"]).default("enquire"),
  interest: z.string().max(60).optional(),
  plot: z.string().regex(/^\d{1,3}$/).optional(),
  visitDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  message: z.string().max(1000).optional(),
  source: z.string().max(200).optional(),
  website: z.string().optional(),   // honeypot: must stay empty
  elapsedMs: z.number().optional(), // time spent on the form
});

// Best-effort rate limit (per server instance): 5 submissions per IP per 10 minutes.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const intents = { visit: "Site visit", brochure: "Brochure request", enquire: "Enquiry" };

export async function POST(req: Request) {
  let body: unknown;
  try { body = await req.json(); } catch { return Response.json({ ok: false, error: "Invalid request" }, { status: 400 }); }

  const parsed = schema.safeParse(body);
  if (!parsed.success) return Response.json({ ok: false, error: "Please check the form fields." }, { status: 400 });
  const d = parsed.data;

  // Bots fill the hidden field or submit instantly. Pretend success, deliver nothing.
  if (d.website || (d.elapsedMs !== undefined && d.elapsedMs < 2500)) return Response.json({ ok: true });

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (limited(ip)) return Response.json({ ok: false, error: "Too many requests. Please try again later." }, { status: 429 });

  const lead = {
    name: d.name,
    phone: d.phone,
    email: d.email ?? null,
    intent: intents[d.intent],
    interest: d.interest ?? null,
    plot: d.plot ?? null,
    visitDate: d.visitDate ?? null,
    message: d.message ?? null,
    source: d.source ?? null,
    submittedAt: new Date().toISOString(),
  };

  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;

  if (!webhook && !(resendKey && to)) {
    // Local development, or a client-review build (REVIEW_MODE=1): accept the form and log it on this machine,
    // so reviewers can try the form without anything being sent anywhere.
    if (process.env.NODE_ENV !== "production" || process.env.REVIEW_MODE === "1") {
      console.info("[enquiry] No delivery configured (dev/review). Lead:", lead);
      return Response.json({ ok: true, dev: true });
    }
    console.error("[enquiry] No delivery channel configured. Set ENQUIRY_WEBHOOK_URL or RESEND_API_KEY + ENQUIRY_TO_EMAIL.");
    return Response.json({ ok: false, error: "Enquiries are temporarily unavailable." }, { status: 503 });
  }

  const tasks: Promise<Response>[] = [];
  if (webhook) {
    tasks.push(fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(process.env.ENQUIRY_WEBHOOK_SECRET ? { "X-Webhook-Secret": process.env.ENQUIRY_WEBHOOK_SECRET } : {}) },
      body: JSON.stringify(lead),
    }));
  }
  if (resendKey && to) {
    const filled = Object.entries(lead).filter(([, v]) => v);
    const rows = filled.map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#685F53">${esc(k)}</td><td style="padding:4px 0">${esc(String(v))}</td></tr>`).join("");
    tasks.push(fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.ENQUIRY_FROM_EMAIL || "Jazzberry Villas <onboarding@resend.dev>",
        to: to.split(",").map((s) => s.trim()),
        ...(lead.email ? { reply_to: lead.email } : {}),
        subject: `${lead.intent}: ${lead.name}${lead.plot ? ` · Plot ${lead.plot}` : ""}`,
        text: filled.map(([k, v]) => `${k}: ${v}`).join("\n"),
        html: `<table style="font-family:system-ui,sans-serif;font-size:14px">${rows}</table>`,
      }),
    }));
  }

  const results = await Promise.allSettled(tasks);
  const delivered = results.some((r) => r.status === "fulfilled" && r.value.ok);
  if (!delivered) {
    console.error("[enquiry] Delivery failed", results.map((r) => (r.status === "fulfilled" ? r.value.status : String(r.reason))));
    return Response.json({ ok: false, error: "We could not send your enquiry. Please email us." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
