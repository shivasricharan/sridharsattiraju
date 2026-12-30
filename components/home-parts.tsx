import { business } from "@/lib/site";

export function TrustStrip() {
  const items = [
    ["FCMA", "Fellow Cost and Management Accountant"],
    ["CFP®", "Certified Financial Planner"],
    ["AMFI Regd.", `Mutual Fund Distributor · ARN ${business.arn}`],
    ["Barkatpura", "Hyderabad, Telangana"],
  ];
  return (
    <section aria-label="Credentials" className="border-b border-line bg-white">
      <ul className="wrap grid grid-cols-2 gap-x-6 gap-y-4 py-6 md:grid-cols-4">
        {items.map(([k, v]) => (
          <li key={k} className="border-l-4 border-gold pl-3">
            <p className="font-serif text-xl text-navy-deep">{k}</p>
            <p className="text-base text-muted">{v}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Decorative hexagon badge in the brand's honeycomb shape. */
export function HexBadge({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 100 87" aria-hidden="true" className="h-14 w-16 shrink-0">
      <path d="M25 2h50l24 41.5L75 85H25L1 43.5z" fill="#eeab04" />
      <text x="50" y="52" textAnchor="middle" fontSize={label.length > 3 ? 20 : 26} fontWeight="800" fill="#000080" fontFamily="var(--font-source), sans-serif">{label}</text>
    </svg>
  );
}

/** Quick contact bar for phones. Hidden from md upwards. */
export function MobileContactBar() {
  const base = "flex min-h-14 flex-1 items-center justify-center text-base font-semibold no-underline";
  return (
    <nav aria-label="Quick contact" className="fixed inset-x-0 bottom-0 z-40 flex border-t-2 border-gold bg-navy-deep text-white md:hidden print:hidden">
      <a className={`${base} text-white`} href={business.phoneHref}>Call</a>
      <a className={`${base} border-x border-white/25 text-white`} href={`mailto:${business.email}`}>Email</a>
      <a className={`${base} bg-gold text-navy-deep`} href="/contact">Message</a>
    </nav>
  );
}
