import { site } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { LegalPage } from "@/components/sections/legal";

export const metadata = pageMeta({ title: "Privacy notice", description: "How Jazzberry Villas uses the details you send through this website.", path: "/privacy" });

/** Describes what this website actually does with data. DRAFT: the client's legal adviser must approve it before launch (see README). */
export default function PrivacyPage() {
  const email = site.contact.email;
  return (
    <LegalPage title="Privacy notice">
      <p>This notice explains what happens to the details you send us through this website.</p>
      <h2>What we collect</h2>
      <ul>
        <li>The details you type into an enquiry form: your name, mobile number, and, if you choose to give them, your email address, what you are interested in, a preferred visit date and your message.</li>
        <li>The page you sent the form from, and the time you sent it.</li>
        <li>Your network (IP) address is checked for a few minutes to block automated spam. It is not saved with your enquiry.</li>
      </ul>
      <h2>How we use it</h2>
      <p>We use these details only to reply to your enquiry, arrange a site visit or send you the brochure, by call, SMS, WhatsApp or email. We do not sell your details.</p>
      <h2>Cookies and tracking</h2>
      <p>This website does not set advertising or analytics cookies. It stores one small marker in your browser for the length of your visit, so the opening animation plays only once.</p>
      <h2>Your choices</h2>
      <p>To see, correct or delete the details you have sent us, or to stop hearing from us, email <a className="text-link" href={`mailto:${email}`}>{email}</a>.</p>
    </LegalPage>
  );
}
