import { ContactCta, PageHero } from "@/components/ui";
import { glossary } from "@/lib/glossary";
import { pageMeta } from "@/lib/seo";
import { disclosures } from "@/lib/site";

export const metadata = pageMeta("Investing glossary", "Plain-language meanings of common mutual fund, NPS, bond and investing terms.", "/glossary");

export default function Glossary() {
  return (
    <>
      <PageHero eyebrow="Glossary" crumb="Glossary" path="/glossary" title="Investing terms, in plain words." lead={disclosures.education} />
      <div className="wrap section max-w-3xl">
        <dl className="divide-y divide-line">
          {glossary.map(([term, meaning]) => (
            <div key={term} className="py-4"><dt className="font-serif text-xl text-navy-deep">{term}</dt><dd className="mt-1">{meaning}</dd></div>
          ))}
        </dl>
      </div>
      <ContactCta />
    </>
  );
}
