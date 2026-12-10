import Link from "next/link";
import { FraudNotice, PageHero, RiskNote } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { addressLine, business, disclosures } from "@/lib/site";

export const metadata = pageMeta("Disclosures & Investor Information", "Registration, commission and conflict disclosure, grievance contact, risk disclosure and investor awareness resources.", "/disclosures");

const resources = [
  ["AMFI (verify an ARN)", "https://www.amfiindia.com"],
  ["SEBI investor education", "https://investor.sebi.gov.in"],
  ["SEBI SCORES complaint portal", "https://scores.sebi.gov.in"],
  ["SMART ODR dispute resolution", "https://smartodr.in"],
  ["PFRDA (NPS)", "https://www.pfrda.org.in"],
  ["RBI Sachet", "https://sachet.rbi.org.in"],
  ["National Cyber Crime Reporting Portal (helpline 1930)", "https://cybercrime.gov.in"],
];

export default function Disclosures() {
  const pending = "To be confirmed";
  const rows = [
    ["Name", business.name], ["Registration", business.designation], ["ARN", business.arn],
    ["ARN valid until", business.arnValidity ?? pending], ["EUIN (where applicable)", business.euin ?? pending],
    ["GSTIN", business.gstin], ["Business address", addressLine], ["Email", business.email], ["Phone", business.phone],
  ];
  return (
    <>
      <PageHero eyebrow="Disclosures" crumb="Disclosures" path="/disclosures" title="Disclosures & Investor Information" />
      <div className="wrap section prose max-w-3xl">
        <dl className="card !p-0">
          {rows.map(([k, v]) => <div key={k} className="grid gap-1 border-b border-line px-5 py-3 last:border-0 sm:grid-cols-[14rem_1fr]"><dt className="font-semibold">{k}</dt><dd className="break-words">{v}</dd></div>)}
        </dl>
        <h2>Commission and conflicts of interest</h2>
        <p>SS Works is a mutual fund distributor and earns commission from asset management companies on investments made in regular plans. This commission is paid out of the scheme&apos;s expense ratio. Rates differ between schemes and fund houses, which can create a conflict of interest. Details of commission applicable to a scheme are available on request.</p>
        <p>Direct plans, bought directly from a fund house, carry no distribution commission and generally have a lower expense ratio. Where other products are facilitated, the provider may also pay a commission or referral fee.</p>
        <p>SS Works and Sridhar Sattiraju are not a SEBI-registered investment adviser or a portfolio manager.</p>
        <h2>Grievances</h2>
        <p>Grievance contact: {business.grievanceContact ?? "to be confirmed. Until then, write to the email address above."}</p>
        <p>For mutual fund complaints you may also approach the asset management company, and then SEBI SCORES.</p>
        <h2>Risk disclosure</h2>
        <RiskNote />
        <p>All investments carry risk, including possible loss of principal. Past performance does not indicate future results. Returns are never guaranteed.</p>
        <p>{disclosures.scope}</p>
        <h2>Anti-fraud notice</h2>
        <FraudNotice />
        <h2>Investor awareness resources</h2>
        <ul>{resources.map(([n, u]) => <li key={u}><a href={u} target="_blank" rel="noopener noreferrer">{n}<span className="sr-only"> (opens in a new tab)</span></a></li>)}</ul>
        <h2>Policies</h2>
        <ul><li><Link href="/privacy">Privacy policy</Link></li><li><Link href="/terms">Terms of use</Link></li></ul>
      </div>
    </>
  );
}
