import { ContactForm } from "@/components/contact-form";
import { FraudNotice, PageHero, RiskNote } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { addressLine, business } from "@/lib/site";

export const metadata = pageMeta("Contact", "Start a conversation with Sridhar Sattiraju at SS Works, Barkatpura, Hyderabad.", "/contact");

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" crumb="Contact" path="/contact" title="Start a Conversation" lead="Send a short note, call or email." />
      <div className="wrap section grid items-start gap-10 lg:grid-cols-[1.6fr_1fr]">
        <ContactForm />
        <div className="space-y-6">
          <address className="card not-italic">
            <h2 className="!text-xl">{business.name}</h2>
            <p>{business.designation}<br />ARN {business.arn}</p>
            <p className="mt-3"><a className="link" href={business.phoneHref}>{business.phone}</a><br /><a className="link break-all" href={`mailto:${business.email}`}>{business.email}</a></p>
            <p className="mt-3">{addressLine}</p>
          </address>
          <FraudNotice />
          <RiskNote />
        </div>
      </div>
    </>
  );
}
