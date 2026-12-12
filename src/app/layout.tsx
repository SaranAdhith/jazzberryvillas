import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Instrument_Sans, Funnel_Sans } from "next/font/google";
import "./globals.css";
import { interests, nav, site } from "@/lib/content";
import { SITE_URL, JsonLd, communityLd } from "@/lib/seo";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { TransitionProvider } from "@/components/providers/transition";
import { EnquiryProvider } from "@/components/enquiry/enquiry-provider";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { StickyCta } from "@/components/layout/sticky-cta";
import { Preloader, introScript } from "@/components/layout/preloader";

// Instrument Serif (headings), Instrument Sans (text) and Funnel Sans (buttons): the same families as the Cholan Properties site.
// Both are downloaded at build time and served from this site: no request goes to Google.
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument-serif", display: "swap" });
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument-sans", display: "swap" });
const ui = Funnel_Sans({ subsets: ["latin"], variable: "--font-funnel-sans", display: "swap", preload: false });

const description = `${site.brand.masterLine.join(" ")} ${site.brand.offer.join(", ")} at ${site.location.line}.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${site.name} · ${site.brand.masterLine.slice(0, 2).join(" ")}`, template: `%s · ${site.name}` },
  description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: site.name, locale: "en_IN", url: "/", images: [{ url: "/og/default.jpg", width: 1200, height: 630, alt: "Artist's impression of the entrance avenue at Jazzberry Villas" }] },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#FBFAF7", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const options = { interests, phone: site.contact.primaryPhone, whatsappNumber: site.contact.whatsappNumber, email: site.contact.email };
  return (
    <html lang="en-IN" className={`${serif.variable} ${sans.variable} ${ui.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <JsonLd data={communityLd()} />
      </head>
      <body>
        <a href="#main" className="fixed left-[var(--page-margin)] top-3 z-[110] -translate-y-[300%] rounded-full bg-ink px-4 py-3 text-step-m1 font-semibold text-linen focus:translate-y-0">Skip to content</a>
        <SmoothScroll>
          <TransitionProvider>
          <EnquiryProvider options={options}>
            <Preloader line={site.brand.masterLine.slice(0, 2).join(" ").replace(/\.$/, "").replace(". ", " · ")} />
            <SiteHeader nav={nav} place={site.location.line} />
            <main id="main">{children}</main>
            <SiteFooter />
            <StickyCta />
          </EnquiryProvider>
          </TransitionProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
