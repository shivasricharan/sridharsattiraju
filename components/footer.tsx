import Image from "next/image";
import Link from "next/link";
import { addressLine, business, disclosures, nav, registrationLine } from "@/lib/site";

export function Footer({ analytics }: { analytics: boolean }) {
  return (
    <footer className="border-t-4 border-gold bg-sand pb-16 md:pb-0">
      <div className="wrap grid gap-10 py-12 md:grid-cols-3">
        <div>
          <Image src="/brand/ss-works-logo.svg" alt="SS Works" width={210} height={57} unoptimized className="block" />
          <p className="mt-0.5 text-lg leading-none font-semibold text-navy italic">{business.tagline}</p>
          <p className="mt-4">{business.name}, {business.credentials}<br />{registrationLine}</p>
        </div>
        <address className="not-italic">
          <p>{addressLine}</p>
          <p className="mt-3"><a className="link" href={`mailto:${business.email}`}>{business.email}</a><br /><a className="link" href={business.phoneHref}>{business.phone}</a></p>
          <p className="mt-3">GSTIN: {business.gstin}</p>
          <p className="mt-3"><a className="link" href={business.linkedin} rel="noopener noreferrer" target="_blank">Follow Sridhar on LinkedIn<span className="sr-only"> (opens in a new tab)</span></a></p>
        </address>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-4 gap-y-1">
            {[...nav, { href: "/first-conversation", label: "First conversation" }, { href: "/how-i-am-paid", label: "How we are paid" }, { href: "/checklists", label: "Checklists" }, { href: "/glossary", label: "Glossary" }, { href: "/privacy", label: "Privacy Policy" }, { href: "/terms", label: "Terms of Use" }].map((n) => (
              <li key={n.href}><Link className="inline-block py-1" href={n.href}>{n.label}</Link></li>
            ))}
          </ul>
          {analytics && <p className="mt-3"><a className="link" href="#cookie-settings">Cookie settings</a></p>}
        </nav>
      </div>
      <div className="wrap border-t border-line py-6 text-base">
        <p className="font-semibold">{disclosures.risk}</p>
        <p className="mt-2 text-muted">{disclosures.antiFraud}</p>
        <p className="mt-2 text-muted">© {new Date().getFullYear()} SS Works</p>
      </div>
    </footer>
  );
}
