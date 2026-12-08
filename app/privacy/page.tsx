import { PageHero } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { addressLine, business } from "@/lib/site";

export const metadata = pageMeta("Privacy Policy", "What SS Works collects through this website, why, and your choices.", "/privacy");

export default function Privacy() {
  return (
    <>
      <PageHero eyebrow="Policy" crumb="Privacy Policy" path="/privacy" title="Privacy Policy" lead="Draft for owner and legal review. Last updated December 2026." />
      <div className="wrap section prose max-w-3xl">
        <h2>Who we are</h2><p>SS Works, {addressLine}. Contact: <a href={`mailto:${business.email}`}>{business.email}</a>.</p>
        <h2>What we collect</h2>
        <ul>
          <li>Contact form: name, email, phone, city, preferred contact method, area of interest, message, consent, and campaign tags from the page address.</li>
          <li>Investor Readiness Check: nothing by default. If you opt in separately: time, any name, email or phone you give, consent and whether you completed it. Your answers are never sent or stored.</li>
          <li>Calculators: your entries stay in your browser.</li>
          <li>Security: a one-way hash of your IP address, kept briefly to limit abuse. Our host also keeps standard server logs.</li>
        </ul>
        <p>We do not ask for PAN, Aadhaar, bank details, passwords, OTPs, transaction information or identity documents. Please do not send them.</p>
        <h2>Why we use it</h2><p>To respond to your request and keep a record of the enquiry, on the basis of your consent.</p>
        <h2>Who processes it</h2><p>Netlify (website hosting), Google (lead spreadsheet) and our email delivery provider. These may process data outside India. We do not sell your information.</p>
        <h2>How long we keep it</h2><p>Enquiries that do not become a client relationship are reviewed and deleted within 12 months, unless the law requires longer.</p>
        <h2>Your choices</h2><p>You may ask to access, correct or delete your information, or withdraw consent, by emailing us.</p>
        <h2>Cookies</h2><p>The site works without cookies. If analytics is enabled, it loads only after you accept, and you can change your choice through Cookie settings.</p>
      </div>
    </>
  );
}
