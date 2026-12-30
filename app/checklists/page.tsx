import { PrintButton } from "@/components/print-button";
import { ContactCta, PageHero, RiskNote } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Checklists", "Printable checklists: preparing for a first conversation, an annual money review, and keeping investment records in order.", "/checklists");

const lists = [
  { id: "first", title: "Before a first conversation", items: [
    "Write down what the money is for, in a sentence.",
    "Note roughly when you may need it.",
    "Think about how you felt in past market falls.",
    "List your existing savings and investments by type, without sending statements.",
    "Note loans or regular repayments you carry.",
    "Check that you have emergency savings set aside.",
    "Write down your questions, including about costs.",
  ] },
  { id: "annual", title: "Once-a-year money review", items: [
    "Has anything changed in my goals, family or income?",
    "Do my investments still match what each goal needs and when?",
    "Do I know what each investment costs me?",
    "Is my emergency fund still enough for three to six months of expenses?",
    "Are my nominations and contact details up to date?",
    "Did I act calmly this year, or did I react to headlines?",
    "Have I decided what I will do, if anything, and written down why?",
  ] },
  { id: "records", title: "Keeping records in order", items: [
    "KYC is complete and details match across accounts.",
    "Each account has a nominee, or a recorded decision not to nominate.",
    "Email and mobile on each account are yours.",
    "Account statements are saved in one place, with a copy for a trusted family member to find.",
    "Someone knows where to look, if you are unavailable.",
    "Passwords and OTPs are never shared with anyone, including callers who say they are helping.",
  ] },
];

export default function Checklists() {
  return (
    <>
      <PageHero eyebrow="Checklists" crumb="Checklists" path="/checklists" title="Simple lists you can tick off and print." lead="Tick boxes on screen to keep your place, or print a copy. Nothing you tick is saved or sent anywhere." />
      <div className="wrap section max-w-3xl">
        <p className="print:hidden"><PrintButton /></p>
        <div className="mt-8 space-y-10">
          {lists.map((l) => (
            <section key={l.id} aria-labelledby={l.id} className="card break-inside-avoid">
              <h2 id={l.id}>{l.title}</h2>
              <ul className="mt-4 space-y-3">
                {l.items.map((i, n) => (
                  <li key={i}>
                    <label className="flex items-start gap-3"><input type="checkbox" className="mt-1.5 size-5 accent-navy" /><span>{i}</span></label>
                    <span className="sr-only">Item {n + 1} of {l.items.length}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <div className="mt-8"><RiskNote /></div>
      </div>
      <ContactCta />
    </>
  );
}
