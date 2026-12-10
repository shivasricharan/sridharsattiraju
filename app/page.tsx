import Image from "next/image";
import Link from "next/link";
import { ContactCta, FraudNotice, RiskNote } from "@/components/ui";
import { getArticles } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { process_, services } from "@/lib/services";
import { business, disclosures } from "@/lib/site";

export const metadata = {
  ...pageMeta("Mutual fund distribution and investor education", "SS Works helps investors approach long-term financial decisions with more clarity. Sridhar Sattiraju, AMFI Regd. Mutual Fund Distributor, ARN 284175.", "/"),
};

const help = [
  ["Mutual fund distribution", "Support in understanding categories, documents and the steps to invest."],
  ["Goal-oriented conversations", "Talk through what the money is for, the time you have and your comfort with risk."],
  ["Onboarding and transaction support", "Practical help with KYC process, forms and transactions."],
  ["Ongoing service and education", "Help with service requests and plain-language investor education."],
];

export default function Home() {
  return (
    <>
      <section className="honeycomb border-b border-line">
        <div className="wrap grid items-center gap-10 py-12 sm:py-20 md:grid-cols-[1.35fr_1fr]">
          <div className="rise">
            <p className="eyebrow">SS Works · {business.tagline}</p>
            <h1>A clearer way to stay invested with confidence.</h1>
            <p className="lead">SS Works helps investors approach long-term financial decisions with more clarity through mutual fund distribution, practical support, and straightforward education.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">Start a Conversation</Link>
              <Link href="/calculators" className="btn-secondary">Explore Calculators</Link>
            </div>
          </div>
          <figure className="mx-auto w-full max-w-[360px] overflow-hidden rounded-2xl border border-line bg-white">
            <Image src="/images/sridhar-editorial.jpg" alt={business.photoAlt} width={360} height={450} priority className="h-auto w-full" />
            <figcaption className="border-t-4 border-gold p-4">
              <strong className="font-serif text-xl text-navy-deep">{business.name}</strong><br />
              {business.credentials}<br />
              {business.designation}<br />ARN {business.arn}
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="wrap section" aria-labelledby="help">
        <h2 id="help">How I Help</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {help.map(([t, d]) => <li key={t} className="card"><h3>{t}</h3><p className="mt-2 text-muted">{d}</p></li>)}
        </ul>
      </section>

      <section className="bg-sage" aria-labelledby="categories">
        <div className="wrap section">
          <h2 id="categories">Service categories</h2>
          <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3">
            {services.map((s) => <li key={s.slug}><Link href={`/services#${s.slug}`} className="card block font-serif text-xl text-navy no-underline hover:border-navy">{s.name}</Link></li>)}
          </ul>
          <p className="mt-5 text-muted">{disclosures.scope}</p>
        </div>
      </section>

      <section className="wrap section" aria-labelledby="process">
        <h2 id="process">A simple process</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-5">
          {process_.map((s, i) => <li key={s.title} className="border-t-2 border-gold pt-4"><span className="eyebrow">Step {i + 1}</span><h3 className="!text-lg">{s.title}</h3></li>)}
        </ol>
        <p className="mt-6">Investment outcomes are never guaranteed. <Link className="link" href="/how-we-work">See how we work</Link></p>
      </section>

      <section className="border-y border-line bg-sand" aria-labelledby="tools">
        <div className="wrap section">
          <h2 id="tools">Calculators and tools</h2>
          <p className="lead">Explore the arithmetic behind a goal using assumptions you choose.</p>
          <ul className="mt-6 flex flex-wrap gap-3">
            {[["sip", "SIP"], ["lump-sum", "Lump sum"], ["goal", "Goal planner"], ["inflation", "Inflation"], ["retirement", "Retirement corpus"], ["readiness", "Investor Readiness Check"]].map(([id, label]) => (
              <li key={id}><Link className="btn-secondary bg-white" href={`/calculators#${id}`}>{label}</Link></li>
            ))}
          </ul>
          <p className="mt-5 text-muted">{disclosures.calculator}</p>
        </div>
      </section>

      <section className="wrap section" aria-labelledby="latest">
        <h2 id="latest">Latest educational resources</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {getArticles().slice(0, 3).map((a) => (
            <li key={a.slug} className="card"><p className="eyebrow">{a.topic}</p><h3><Link href={`/resources/${a.slug}`}>{a.title}</Link></h3><p className="mt-2 text-muted">{a.description}</p></li>
          ))}
        </ul>
        <p className="mt-5 text-muted">{disclosures.education}</p>
        <div className="mt-10 grid gap-4"><FraudNotice /><RiskNote /></div>
      </section>
      <ContactCta />
    </>
  );
}
