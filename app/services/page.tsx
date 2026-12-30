import Link from "next/link";
import { ContactCta, PageHero, RiskNote } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { services } from "@/lib/services";

export const metadata = pageMeta("Services", "Mutual funds, NPS, ETFs, bonds, fixed deposits and PMS: what each category means, its limits and how SS Works may help.", "/services");

export default function Services() {
  return (
    <>
      <PageHero eyebrow="Services" crumb="Services" path="/services" title="Service categories, explained with their limits." lead="These descriptions are general information, not a recommendation to buy or sell anything." />
      <div className="wrap section grid gap-6 lg:grid-cols-2">
        {services.map((s) => (
          <article key={s.slug} id={s.slug} className="card scroll-mt-6">
            <h2>{s.name}</h2>
            <dl className="mt-4 space-y-3">
              {[["What it means", s.means], ["Who may find it relevant", s.relevant], ["What SS Works may help facilitate", s.helps], ["Important limitations", s.limits]].map(([k, v]) => (
                <div key={k}><dt className="font-semibold text-teal">{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
            <p className="mt-4 border-l-4 border-gold bg-sand px-3 py-2">{s.disclosure}</p>
            <p className="mt-4"><Link className="link" href={"/services/" + s.slug}>Read the full {s.name} guide<span className="sr-only"> (costs, risks and questions to ask)</span></Link></p>
          </article>
        ))}
        <div className="lg:col-span-2"><RiskNote /></div>
      </div>
      <ContactCta />
    </>
  );
}
