import Image from "next/image";
import { ContactCta, PageHero } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { business, registrationLine } from "@/lib/site";

export const metadata = pageMeta("About Sridhar Sattiraju", "Sridhar Sattiraju, FCMA, CFP®, AMFI Regd. Mutual Fund Distributor (ARN 284175), and the SS Works approach.", "/about");

const values = [
  ["Clarity", "Plain language, and time for questions."],
  ["Discipline", "Steady habits matter more than reacting to headlines."],
  ["Transparency", "Be open about how a distributor is paid and where the limits are."],
  ["Long-term thinking", "Start from goals and time horizons."],
  ["Service", "Help with the practical details, not only the first step."],
];

export default function About() {
  return (
    <>
      <PageHero eyebrow="About" crumb="About" path="/about" title="Money conversations should feel clearer, not more complicated." />
      <div className="wrap section grid gap-10 md:grid-cols-[minmax(0,300px)_1fr]">
        <div>
          <Image src="/images/sridhar-about.jpg" alt={business.photoAlt} width={264} height={330} priority className="h-auto w-full max-w-[300px] rounded-2xl border border-line" />
          <p className="mt-4"><a className="btn-primary" href={business.linkedin} target="_blank" rel="noopener noreferrer">Follow Sridhar on LinkedIn<span className="sr-only"> (opens in a new tab)</span></a></p>
        </div>
        <div className="max-w-2xl">
          <h2>{business.name}</h2>
          <p className="mt-2 font-semibold">{business.credentials}<br />{registrationLine}</p>
          {/* Replace with the owner-approved biography (see docs/CONTENT.md). */}
          <p className="mt-5">Sridhar Sattiraju is an AMFI-registered mutual fund distributor based in Barkatpura, Hyderabad, and works under the name SS Works. The practice offers mutual fund distribution, investor education and service support.</p>
          <h2 className="mt-10">The SS Works philosophy</h2>
          <p className="mt-3">Money matters are serious, and they should still be easy to talk about. We begin with the person and the purpose, explain risks and costs openly, and never promise an outcome.</p>
        </div>
      </div>
      <section className="bg-sage" aria-labelledby="values">
        <div className="wrap section">
          <h2 id="values">Values</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {values.map(([t, d]) => <li key={t} className="card"><h3>{t}</h3><p className="mt-2 text-muted">{d}</p></li>)}
          </ul>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
