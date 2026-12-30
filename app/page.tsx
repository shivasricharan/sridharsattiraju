import Image from "next/image";
import Link from "next/link";
import { HexBadge, TrustStrip } from "@/components/home-parts";
import { ContactCta, FraudNotice, RiskNote } from "@/components/ui";
import { getArticles } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { faqs, process_, services } from "@/lib/services";
import { business, disclosures } from "@/lib/site";

export const metadata = pageMeta("Mutual fund distribution and investor education, Hyderabad", "SS Works helps investors approach long-term financial decisions with more clarity. Sridhar Sattiraju, AMFI Regd. Mutual Fund Distributor, ARN 284175, Barkatpura, Hyderabad.", "/");

const help = [
  ["Mutual fund distribution", "Support in understanding categories, documents and the steps to invest."],
  ["Goal-oriented conversations", "Talk through what the money is for, the time you have and your comfort with risk."],
  ["Onboarding and transaction support", "Practical help with the KYC process, forms and transactions."],
  ["Ongoing service and education", "Help with service requests and plain-language investor education."],
];

const situations = [
  ["Starting out", "You have begun earning and want to understand where to begin, without jargon or pressure."],
  ["Saving for a goal", "Education, a home, or retirement: you know what the money is for and want to talk through how time and risk fit in."],
  ["Investments scattered", "Policies, deposits and funds accumulated over the years, and you would like to see the whole picture and keep records in order."],
  ["Unsettled by the market", "A fall has left you unsure. A calm conversation can help separate what you can control from what you cannot."],
];

const badges: Record<string, string> = { "mutual-funds": "MF", nps: "NPS", etfs: "ETF", bonds: "Bond", "fixed-deposits": "FD", pms: "PMS" };

export default function Home() {
  const featured = ["what-is-a-mutual-fund", "regular-vs-direct-plans", "how-to-spot-investment-fraud"];
  const all = getArticles();
  const articles = featured.map((slug) => all.find((a) => a.slug === slug)).filter((a) => a !== undefined);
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
            <Image src="/images/sridhar-editorial.jpg" alt={business.photoAlt} width={720} height={900} priority className="h-auto w-full" />
            <figcaption className="border-t-4 border-gold p-4">
              <strong className="font-serif text-xl text-navy-deep">{business.name}</strong><br />
              {business.credentials}<br />
              {business.designation}<br />ARN {business.arn}
            </figcaption>
          </figure>
        </div>
      </section>
      <TrustStrip />

      <section className="wrap section" aria-labelledby="who">
        <p className="eyebrow">Who this is for</p>
        <h2 id="who">Wherever you are on the journey</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {situations.map(([t, d]) => <li key={t} className="card"><h3>{t}</h3><p className="mt-2 text-muted">{d}</p></li>)}
        </ul>
      </section>

      <section className="border-y border-line bg-sand" aria-labelledby="help">
        <div className="wrap section">
          <h2 id="help">How I Help</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {help.map(([t, d]) => <li key={t} className="card"><h3>{t}</h3><p className="mt-2 text-muted">{d}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="wrap section" aria-labelledby="categories">
        <p className="eyebrow">Service categories</p>
        <h2 id="categories">Six categories, each explained with its limits</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="card flex h-full items-start gap-4 no-underline hover:border-navy">
                <HexBadge label={badges[s.slug]} />
                <span><span className="block font-serif text-xl text-navy">{s.name}</span><span className="mt-1 block text-base text-muted">{s.means}</span></span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-muted">{disclosures.scope}</p>
      </section>

      <section className="bg-navy-deep text-white" aria-labelledby="first">
        <div className="wrap section grid items-center gap-8 md:grid-cols-2">
          <div>
            <p className="eyebrow !text-gold">First conversation</p>
            <h2 id="first" className="!text-white">No pressure, no paperwork, no decisions on the day</h2>
            <p className="mt-4 text-white/85">We start with you: what the money is for, when you may need it and how you feel about ups and downs. Then we explain how the relevant categories work, what they cost and where the risks lie.</p>
            <p className="mt-6"><Link href="/first-conversation" className="btn border-gold bg-gold text-navy-deep hover:bg-white">What to expect</Link></p>
          </div>
          <div className="rounded-2xl border border-white/25 p-6">
            <h3 className="!text-white">Open about how we are paid</h3>
            <p className="mt-2 text-white/85">A distributor earns commission from fund houses on regular plans. That creates a conflict of interest, and you should hear about it before you decide anything.</p>
            <p className="mt-4"><Link href="/disclosures" className="font-semibold text-gold underline">Read the full disclosure</Link></p>
          </div>
        </div>
      </section>

      <section className="wrap section" aria-labelledby="process">
        <h2 id="process">A simple process</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-5">
          {process_.map((s, i) => <li key={s.title} className="border-t-2 border-gold pt-4"><span className="eyebrow">Step {i + 1}</span><h3 className="!text-lg">{s.title}</h3><p className="mt-2 text-base text-muted">{s.text}</p></li>)}
        </ol>
        <p className="mt-6">Investment outcomes are never guaranteed. <Link className="link" href="/how-we-work">See how we work</Link></p>
      </section>

      <section className="border-y border-line bg-sage" aria-labelledby="tools">
        <div className="wrap section">
          <h2 id="tools">Calculators and tools</h2>
          <p className="lead">Explore the arithmetic behind a goal using assumptions you choose. We never fill in a return for you.</p>
          <ul className="mt-6 flex flex-wrap gap-3">
            {[["readiness", "Investor Readiness Check"], ["sip", "SIP"], ["step-up", "Step-up SIP"], ["lump-sum", "Lump sum"], ["goal", "Goal planner"], ["inflation", "Inflation"], ["retirement", "Retirement corpus"], ["cost-impact", "Cost impact"]].map(([id, label]) => (
              <li key={id}><Link className="btn-secondary bg-white" href={`/calculators#${id}`}>{label}</Link></li>
            ))}
          </ul>
          <p className="mt-5 text-muted">{disclosures.calculator}</p>
        </div>
      </section>

      <section className="wrap section" aria-labelledby="latest">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="latest">Start with these guides</h2>
          <Link className="link" href="/resources">Browse all resources</Link>
        </div>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {articles.map((a) => (
            <li key={a.slug} className="card"><p className="eyebrow">{a.topic}</p><h3><Link href={`/resources/${a.slug}`}>{a.title}</Link></h3><p className="mt-2 text-muted">{a.description}</p></li>
          ))}
        </ul>
        <p className="mt-5 text-muted">{disclosures.education} Also see the <Link className="link" href="/checklists">checklists</Link> and <Link className="link" href="/glossary">glossary</Link>.</p>
      </section>

      <section className="border-t border-line bg-sand" aria-labelledby="faq">
        <div className="wrap section">
          <h2 id="faq">Questions people ask</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {[faqs[0], faqs[2], faqs[6]].map((f) => <li key={f.id} className="card"><h3>{f.q}</h3><p className="mt-2 text-muted">{f.a}</p></li>)}
          </ul>
          <p className="mt-5"><Link className="link" href="/faqs">All questions and answers</Link></p>
        </div>
      </section>

      <div className="wrap section grid gap-4"><FraudNotice /><RiskNote /></div>
      <ContactCta />
    </>
  );
}
