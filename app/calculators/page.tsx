import { Calculators } from "@/components/calculators";
import { ReadinessCheck } from "@/components/readiness-check";
import { PageHero, RiskNote } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { disclosures } from "@/lib/site";

export const metadata = pageMeta("Calculators & Tools", "Educational SIP, lump-sum, goal, inflation and retirement calculators, and an Investor Readiness Check.", "/calculators");

const links = [["sip", "SIP"], ["lump-sum", "Lump sum"], ["goal", "Goal planner"], ["inflation", "Inflation"], ["retirement", "Retirement"], ["readiness", "Readiness check"]];

export default function CalculatorsPage() {
  return (
    <>
      <PageHero eyebrow="Calculators & Tools" crumb="Calculators & Tools" path="/calculators" title="Explore the numbers with your own assumptions." lead={disclosures.calculator} />
      <div className="wrap section max-w-5xl">
        <nav aria-label="Tools on this page" className="mb-8 flex flex-wrap gap-3">
          {links.map(([id, l]) => <a key={id} className="btn-secondary" href={`#${id}`}>{l}</a>)}
        </nav>
        <Calculators />
        <div className="mt-8"><ReadinessCheck /></div>
        <div className="mt-8"><RiskNote /></div>
      </div>
    </>
  );
}
