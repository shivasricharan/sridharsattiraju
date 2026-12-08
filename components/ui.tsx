import Link from "next/link";
import { business, disclosures, siteUrl } from "@/lib/site";

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function PageHero({ eyebrow, title, lead, path, crumb }: { eyebrow: string; title: string; lead?: string; path: string; crumb: string }) {
  const base = siteUrl();
  return (
    <header className="honeycomb border-b border-line">
      <div className="wrap py-12 sm:py-16">
        <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: base },
          { "@type": "ListItem", position: 2, name: crumb, item: `${base}${path}` },
        ] }} />
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="max-w-3xl">{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </header>
  );
}

export function RiskNote() {
  return <p className="border-l-4 border-gold bg-sand px-4 py-3 font-semibold">{disclosures.risk}</p>;
}

export function FraudNotice() {
  return (
    <aside aria-labelledby="fraud-heading" className="rounded-2xl border-2 border-gold bg-white p-6">
      <h2 id="fraud-heading" className="!text-xl">Protect yourself from fraud</h2>
      <p className="mt-2">{disclosures.antiFraud}</p>
      <p className="mt-2"><Link className="link" href="/faqs#fraud">How to identify investment fraud</Link></p>
    </aside>
  );
}

export function ContactCta() {
  return (
    <section className="bg-navy-deep text-white" aria-labelledby="cta-heading">
      <div className="wrap section">
        <h2 id="cta-heading" className="!text-white">Have a question about your next step?</h2>
        <p className="mt-3 max-w-xl text-white/85">A conversation is a calm place to begin. There is no need to share any financial or identity details.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/contact" className="btn border-gold bg-gold text-navy-deep hover:bg-white">Start a Conversation</Link>
          <a href={business.phoneHref} className="btn border-white text-white hover:bg-white/10">Call {business.phone}</a>
        </div>
      </div>
    </section>
  );
}
