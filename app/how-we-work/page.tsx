import { ContactCta, PageHero, RiskNote } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { process_ } from "@/lib/services";

export const metadata = pageMeta("How We Work", "From a first conversation to ongoing service support: the five steps at SS Works.", "/how-we-work");

export default function HowWeWork() {
  return (
    <>
      <PageHero eyebrow="How We Work" crumb="How We Work" path="/how-we-work" title="Five unhurried steps." lead="You decide whether and when to proceed. Investment outcomes are never guaranteed." />
      <div className="wrap section">
        <ol className="max-w-3xl space-y-5">
          {process_.map((s, i) => (
            <li key={s.title} className="card flex gap-5">
              <span aria-hidden="true" className="font-serif text-3xl text-gold-ink">{i + 1}</span>
              <div><h2 className="!text-xl">{s.title}</h2><p className="mt-2 text-muted">{s.text}</p></div>
            </li>
          ))}
        </ol>
        <div className="mt-8 max-w-3xl"><RiskNote /></div>
      </div>
      <ContactCta />
    </>
  );
}
