import Link from "next/link";
import { ContactCta, JsonLd, PageHero, RiskNote } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { faqs } from "@/lib/services";

export const metadata = pageMeta("FAQs", "Answers about mutual fund distribution, ARN, regular and direct plans, onboarding and fraud safety.", "/faqs");

export default function Faqs() {
  return (
    <>
      <PageHero eyebrow="FAQs" crumb="FAQs" path="/faqs" title="Questions investors often ask." />
      <div className="wrap section max-w-3xl">
        <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
        <div className="space-y-8">
          {faqs.map((f) => (
            <section key={f.id} id={f.id} className="scroll-mt-6 border-b border-line pb-6">
              <h2 className="!text-xl">{f.q}</h2>
              <p className="mt-2">{f.a}</p>
              {f.id === "disclosures" && <p className="mt-2"><Link className="link" href="/disclosures">Disclosures & Investor Information</Link></p>}
            </section>
          ))}
        </div>
        <div className="mt-8"><RiskNote /></div>
      </div>
      <ContactCta />
    </>
  );
}
