import Link from "next/link";
import { ContactCta, PageHero, RiskNote } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { business } from "@/lib/site";

export const metadata = pageMeta("What to expect in a first conversation", "How a first conversation with SS Works works: what we talk about, what to bring, what never to send, and what happens next.", "/first-conversation");

const agenda = [
  ["Your situation, in your words", "What you are saving for, roughly when you may need it, and what has made you think about it now."],
  ["What you already have", "A general picture, not statements. Existing investments, insurance, loans and emergency savings help us talk about the right questions."],
  ["Comfort with ups and downs", "How you felt in past market falls, and what level of movement you could live with without losing sleep."],
  ["How the categories work", "A plain walk through whichever of mutual funds, NPS, ETFs, bonds, fixed deposits or PMS are relevant, including costs and risks."],
  ["How SS Works is paid", "Before any decision, we explain what a distributor earns and where that creates a conflict of interest."],
  ["What happens next", "If you wish to proceed, the documents and steps. If you do not, that is a perfectly good outcome."],
];

export default function FirstConversation() {
  return (
    <>
      <PageHero eyebrow="First conversation" crumb="First conversation" path="/first-conversation" title="What to expect when we first talk." lead="No pressure, no forms to fill in advance, and no decisions on the day." />
      <div className="wrap section grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h2>What we will cover</h2>
          <ol className="mt-6 space-y-4">
            {agenda.map(([t, d], i) => (
              <li key={t} className="card flex gap-4">
                <span aria-hidden="true" className="font-serif text-3xl text-gold-ink">{i + 1}</span>
                <div><h3>{t}</h3><p className="mt-1 text-muted">{d}</p></div>
              </li>
            ))}
          </ol>
          <h2 className="mt-12">What it is not</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>A sales pitch. We will not push a product, a scheme or a deadline.</li>
            <li>A prediction. Nobody can promise what markets will do.</li>
            <li>An assessment you pass or fail. There are no wrong answers about your goals.</li>
          </ul>
        </div>
        <div className="space-y-6">
          <section className="card" aria-labelledby="bring">
            <h2 id="bring" className="!text-xl">Helpful to think about</h2>
            <ul className="mt-3 list-disc space-y-1 pl-6">
              <li>Your goals and rough timelines</li>
              <li>What you can set aside regularly</li>
              <li>Any questions or worries</li>
              <li>Who else the decision affects</li>
            </ul>
          </section>
          <section className="card border-gold" aria-labelledby="never">
            <h2 id="never" className="!text-xl">Please do not send</h2>
            <p className="mt-3">PAN or Aadhaar numbers, bank details, passwords, OTPs, statements or identity documents, through this website, email or messages. When paperwork is needed later, it is handled through proper KYC and transaction channels.</p>
          </section>
          <section className="card" aria-labelledby="reach">
            <h2 id="reach" className="!text-xl">Ways to begin</h2>
            <p className="mt-3"><Link className="link" href="/contact">Send a message</Link><br /><a className="link" href={business.phoneHref}>Call {business.phone}</a><br /><a className="link break-all" href={`mailto:${business.email}`}>{business.email}</a></p>
            <p className="mt-3 text-base text-muted">Related: <Link className="link" href="/checklists">checklists to prepare</Link> and <Link className="link" href="/disclosures">commission and conflict disclosure</Link>.</p>
          </section>
        </div>
      </div>
      <div className="wrap pb-12"><RiskNote /></div>
      <ContactCta />
    </>
  );
}
