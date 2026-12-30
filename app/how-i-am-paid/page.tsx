import Link from "next/link";
import { ContactCta, PageHero, RiskNote } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { business } from "@/lib/site";

export const metadata = pageMeta("How SS Works is paid", "A plain explanation of distributor commission, regular and direct plans, and the conflict of interest every distributor has.", "/how-i-am-paid");

export default function HowIAmPaid() {
  return (
    <>
      <PageHero eyebrow="Transparency" crumb="How SS Works is paid" path="/how-i-am-paid" title="How SS Works is paid, and why it matters to you." lead="You should know how the person helping you earns before you decide anything." />
      <div className="wrap section prose max-w-3xl">
        <h2>The short version</h2>
        <p>{business.name} is an AMFI-registered mutual fund distributor, not a SEBI-registered investment adviser. Mutual fund distributors are paid by fund houses rather than by charging investors a distribution fee. When you invest in a <strong>regular plan</strong> of a mutual fund through a distributor, the fund house pays the distributor a commission out of the scheme&apos;s expense ratio.</p>
        <h2>What that means in practice</h2>
        <ul>
          <li>You do not write a cheque to the distributor. The commission is built into the scheme&apos;s running cost and is already reflected in the NAV.</li>
          <li>Commission varies by fund house, scheme and sometimes by how long you stay invested.</li>
          <li>Regular plans therefore cost more than <strong>direct plans</strong> of the same scheme, which you can buy yourself from the fund house with no distributor involved.</li>
          <li>The difference is what pays for the service: explanation, onboarding, transaction help and ongoing support.</li>
        </ul>
        <h2>The conflict of interest, stated plainly</h2>
        <p>Because a distributor is paid when you invest, there can be a temptation to encourage investing, or to favour schemes that pay more. We are open about this so you can weigh what you hear. It is one reason we explain costs and risks first, do not make performance promises, and are comfortable if you decide not to proceed.</p>
        <h2>Direct plans are a real option</h2>
        <p>If you are comfortable choosing schemes yourself, tracking them and handling paperwork, direct plans may suit you. If you would value help with explanation, documentation and service, a regular plan through a distributor is how that help is paid for. Either is a legitimate choice, and we are happy to explain both.</p>
        <h2>Other products</h2>
        <p>Where other products such as NPS, bonds, fixed deposits, ETFs or PMS are facilitated, the provider may pay a commission or referral fee. Availability and terms depend on regulations and approved business scope.</p>
        <h2>Ask us</h2>
        <p>Scheme-wise commission details are available on request. Write to <a href={`mailto:${business.email}`}>{business.email}</a> or see the <Link href="/disclosures">disclosures page</Link>.</p>
        <RiskNote />
      </div>
      <ContactCta />
    </>
  );
}
