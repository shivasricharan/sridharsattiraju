"use client";
import { useState } from "react";
import * as calc from "@/lib/calculators";
import { disclosures } from "@/lib/site";

type Spec = { key: string; label: string; min: number; max: number; integer?: boolean };
type Values = Record<string, number>;
const { inr } = calc;

const amount = (key: string, label: string, min = 1): Spec => ({ key, label, min, max: 1e10 });
const years = (key: string, label: string): Spec => ({ key, label, min: 1, max: 50, integer: true });
const rate = (key: string, label: string): Spec => ({ key, label, min: 0, max: 30 });

function Calculator({ id, title, intro, fields, check, children }: {
  id: string; title: string; intro: string; fields: Spec[];
  check?: (v: Values) => string | null; children: (v: Values) => React.ReactNode;
}) {
  const [raw, setRaw] = useState<Record<string, string>>({}); // deliberately empty: no suggested assumptions
  const values: Values = {};
  const errors: Record<string, string> = {};
  for (const f of fields) {
    const text = raw[f.key] ?? "";
    if (text === "") continue;
    const n = Number(text);
    if (!Number.isFinite(n) || n < f.min || n > f.max || (f.integer && !Number.isInteger(n))) {
      errors[f.key] = `Enter ${f.integer ? "a whole number" : "a number"} from ${f.min} to ${f.max.toLocaleString("en-IN")}.`;
    } else values[f.key] = n;
  }
  const complete = fields.every((f) => f.key in values);
  const problem = complete ? check?.(values) : null;

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="card scroll-mt-6">
      <h2 id={`${id}-title`}>{title}</h2>
      <p className="mt-2 text-muted">{intro}</p>
      <p className="mt-4 border-l-4 border-gold bg-sand px-4 py-3 font-semibold">{disclosures.calculator}</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {fields.map((f) => (
          <div key={f.key} className="flex flex-col justify-end">
            <label htmlFor={`${id}-${f.key}`} className="font-semibold">{f.label}</label>
            <input id={`${id}-${f.key}`} className="field" type="number" inputMode="decimal" min={f.min} max={f.max} step={f.integer ? 1 : "any"}
              value={raw[f.key] ?? ""} onChange={(e) => setRaw({ ...raw, [f.key]: e.target.value })}
              aria-invalid={!!errors[f.key]} aria-describedby={errors[f.key] ? `${id}-${f.key}-error` : undefined} />
            {errors[f.key] && <p id={`${id}-${f.key}-error`} className="text-base font-semibold text-[#a11212]">{errors[f.key]}</p>}
          </div>
        ))}
      </div>
      <div className="mt-6" aria-live="polite">
        {problem ? <p className="font-semibold text-[#a11212]">{problem}</p> : complete ? children(values) : <p className="text-muted">Fill in every field to see an illustration.</p>}
      </div>
    </section>
  );
}

function Totals({ items }: { items: [string, string][] }) {
  return (
    <dl className="grid gap-3 sm:grid-cols-3">
      {items.map(([k, v]) => <div key={k} className="rounded-xl bg-sage p-4"><dt className="text-base">{k}</dt><dd className="font-serif text-2xl break-words text-navy-deep">{v}</dd></div>)}
    </dl>
  );
}

function Table({ caption, head, rows }: { caption: string; head: string[]; rows: (string | number)[][] }) {
  return (
    <details className="mt-4">
      <summary className="cursor-pointer py-2 font-semibold text-navy">{caption}</summary>
      <div className="max-h-96 overflow-auto" tabIndex={0} role="region" aria-label={caption}>
        <table className="w-full text-right text-base">
          <caption className="sr-only">{caption}</caption>
          <thead><tr>{head.map((h) => <th key={h} scope="col" className="sticky top-0 bg-white px-2 py-2">{h}</th>)}</tr></thead>
          <tbody>{rows.map((r) => <tr key={r[0]} className="border-t border-line">{r.map((c, i) => <td key={i} className="px-2 py-1">{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </details>
  );
}

function Chart({ rows }: { rows: calc.YearRow[] }) {
  const [show, setShow] = useState(false);
  const max = Math.max(...rows.map((r) => r.value));
  const w = 100 / rows.length;
  return (
    <div className="mt-3">
      <button type="button" className="link min-h-11" aria-expanded={show} onClick={() => setShow(!show)}>{show ? "Hide growth chart" : "Show growth chart"}</button>
      {show && (
        <figure>
          <svg viewBox="0 0 100 50" preserveAspectRatio="none" className="h-56 w-full" role="img" aria-label={`Illustrative value over ${rows.length} years. The year-by-year table lists the figures.`}>
            {rows.map((r, i) => (
              <g key={r.year}>
                <rect x={i * w + w * 0.15} width={w * 0.7} y={50 - (r.value / max) * 50} height={(r.value / max) * 50} fill="#eeab04" />
                <rect x={i * w + w * 0.15} width={w * 0.7} y={50 - (r.invested / max) * 50} height={(r.invested / max) * 50} fill="#000080" />
              </g>
            ))}
          </svg>
          <figcaption className="text-base text-muted">Navy: amount invested. Gold above it: illustrative gains. Years 1 to {rows.length}.</figcaption>
        </figure>
      )}
    </div>
  );
}

function Growth({ rows, firstLabel }: { rows: calc.YearRow[]; firstLabel: string }) {
  const last = rows[rows.length - 1];
  return (
    <>
      <Totals items={[[firstLabel, inr(last.invested)], ["Illustrative estimated value", inr(last.value)], ["Illustrative gains", inr(last.value - last.invested)]]} />
      <Table caption="Year-by-year table" head={["Year", "Invested", "Illustrative value", "Illustrative gains"]}
        rows={rows.map((r) => [r.year, inr(r.invested), inr(r.value), inr(r.value - r.invested)])} />
      <Chart rows={rows} />
    </>
  );
}

const Assumptions = ({ items }: { items: string[] }) => (
  <>
    <h3 className="mt-5">Assumptions and limitations</h3>
    <ul className="mt-2 list-disc pl-6 text-base">{items.map((i) => <li key={i}>{i}</li>)}</ul>
  </>
);

const common = "Returns are assumed constant. Real returns vary and can be negative. Taxes, charges and exit loads are ignored.";

export function Calculators() {
  return (
    <div className="space-y-8">
      <Calculator id="sip" title="SIP Calculator" intro="A fixed amount invested at the start of every month."
        fields={[amount("amount", "Monthly investment amount (₹)"), years("years", "Investment duration (years)"), rate("rate", "Illustrative annual return assumption (%)")]}>
        {(v) => <><Growth rows={calc.sip(v.amount, v.years, v.rate)} firstLabel="Total invested" /><Assumptions items={[common, "Monthly compounding at a rate equivalent to the annual figure."]} /></>}
      </Calculator>
      <Calculator id="lump-sum" title="Lump-Sum Calculator" intro="A single amount invested once."
        fields={[amount("amount", "Initial investment (₹)"), years("years", "Duration (years)"), rate("rate", "Illustrative annual return assumption (%)")]}>
        {(v) => <><Growth rows={calc.lumpSum(v.amount, v.years, v.rate)} firstLabel="Initial amount" /><Assumptions items={[common, "Compounded once a year."]} /></>}
      </Calculator>
      <Calculator id="goal" title="Goal Planner" intro="What a monthly contribution might need to be to reach an amount you choose."
        fields={[amount("target", "Target amount (₹)"), years("years", "Years remaining"), amount("existing", "Existing savings (₹, enter 0 if none)", 0), rate("rate", "Illustrative annual return assumption (%)")]}>
        {(v) => {
          const r = calc.goal(v.target, v.years, v.existing, v.rate);
          return <><Totals items={[["Estimated monthly contribution", inr(r.contribution)], ["Total planned contribution", inr(r.totalContribution)], ["Existing savings could illustratively become", inr(r.existingValue)]]} />
            <Assumptions items={[common, "Contributions are made at the start of each month.", "The target is not adjusted for inflation. Use the inflation calculator first if needed."]} /></>;
        }}
      </Calculator>
      <Calculator id="inflation" title="Inflation Calculator" intro="How a cost might change over time."
        fields={[amount("amount", "Current expense or goal amount (₹)"), years("years", "Number of years"), rate("rate", "Inflation assumption (% a year)")]}>
        {(v) => {
          const rows = calc.inflation(v.amount, v.years, v.rate);
          return <><Totals items={[["Current amount", inr(v.amount)], ["Illustrative future cost", inr(rows[rows.length - 1].value)]]} />
            <Table caption="Annual progression table" head={["Year", "Illustrative cost"]} rows={rows.map((r) => [r.year, inr(r.value)])} />
            <Assumptions items={["One constant inflation rate is applied each year. Actual inflation varies by year and by type of expense."]} /></>;
        }}
      </Calculator>
      <Calculator id="retirement" title="Retirement Corpus Estimator" intro="A rough range for the amount needed at retirement."
        fields={[
          { key: "age", label: "Current age", min: 18, max: 80, integer: true },
          { key: "retireAge", label: "Planned retirement age", min: 19, max: 90, integer: true },
          amount("monthlyExpense", "Current monthly expenses (₹)"), rate("inflationPct", "Expected inflation assumption (%)"),
          years("yearsRetired", "Years in retirement"), amount("savings", "Existing retirement savings (₹, enter 0 if none)", 0),
          rate("preReturnPct", "Illustrative return before retirement (%)"), rate("postReturnPct", "Illustrative return during retirement (%)"),
        ]}
        check={(v) => (v.retireAge <= v.age ? "Planned retirement age must be greater than current age." : null)}>
        {(v) => {
          const r = calc.retirement(v as calc.RetirementInput);
          return <><Totals items={[["Illustrative future monthly expense", inr(r.futureMonthly)], ["Estimated retirement-corpus range", `${inr(r.low)} to ${inr(r.high)}`], ["Existing savings could illustratively become", inr(r.savingsAtRetirement)]]} />
            <Assumptions items={[common, `Retirement is ${r.yearsToGo} years away. Expenses rise with your inflation figure and are drawn at the start of each year.`, "The range shows your retirement-period return assumption one percentage point higher and lower.", "Healthcare shocks, other income, longevity beyond your figure and money left over are not modelled.", "This is not a recommendation and suggests no product."]} /></>;
        }}
      </Calculator>
    </div>
  );
}
