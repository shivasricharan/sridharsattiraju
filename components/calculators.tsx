"use client";
import { useState } from "react";
import * as calc from "@/lib/calculators";
import { disclosures } from "@/lib/site";
import { Bars, LineChart, palette, type Series } from "@/components/charts";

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

const pct = (n: number) => `${+n.toFixed(2)}%`;
const styleFor = (label: string) =>
  label === "Lower" ? { color: palette.lower, dash: "8 4", width: 3 } : label === "Higher" ? { color: palette.higher, dash: "3 3", width: 3 } : { color: palette.your, dash: undefined, width: 4 };

/** Lines for the entered return and the same figure two points lower and higher. */
function spreadSeries(rate: number, values: (rate: number) => number[]): Series[] {
  return calc.rateSpread(rate).map((s) => ({ name: `${s.label}: ${pct(s.rate)} a year`, values: values(s.rate), ...styleFor(s.label) }));
}

function SmallTable({ caption, head, rows }: { caption: string; head: string[]; rows: string[][] }) {
  return (
    <div className="mt-5 overflow-x-auto">
      <table className="w-full text-left text-base">
        <caption className="pb-2 text-left font-semibold text-navy">{caption}</caption>
        <thead><tr>{head.map((h) => <th key={h} scope="col" className="px-2 py-2">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r) => <tr key={r[0]} className="border-t border-line">{r.map((c, i) => <td key={i} className="px-2 py-2">{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

function Growth({ make, rate, firstLabel, start }: { make: (rate: number) => calc.YearRow[]; rate: number; firstLabel: string; start: number }) {
  const rows = make(rate);
  const last = rows[rows.length - 1];
  const series: Series[] = [
    { name: "Amount invested", color: palette.invested, dash: "2 4", width: 3, values: [start, ...rows.map((r) => r.invested)] },
    ...spreadSeries(rate, (r) => [start, ...make(r).map((x) => x.value)]),
  ];
  return (
    <>
      <Totals items={[[firstLabel, inr(last.invested)], ["Illustrative estimated value", inr(last.value)], ["Illustrative gains", inr(last.value - last.invested)]]} />
      <LineChart series={series} summary={`Line chart of illustrative value over ${rows.length} years at three return assumptions, against the amount invested. The table and the year slider give exact figures.`} />
      <Table caption="Year-by-year table" head={["Year", "Invested", "Illustrative value", "Illustrative gains"]}
        rows={rows.map((r) => [r.year, inr(r.invested), inr(r.value), inr(r.value - r.invested)])} />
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
const spreadNote = "The lower and higher lines move your return assumption by two percentage points, to show how sensitive the result is. They are not predictions.";
const ordinal = (d: number) => (d === 0 ? "Now" : `${d} year${d > 1 ? "s" : ""} later`);

export function Calculators() {
  return (
    <div className="space-y-8">
      <Calculator id="sip" title="SIP Calculator" intro="A fixed amount invested at the start of every month."
        fields={[amount("amount", "Monthly investment amount (₹)"), years("years", "Investment duration (years)"), rate("rate", "Illustrative annual return assumption (%)")]}>
        {(v) => <><Growth make={(r) => calc.sip(v.amount, v.years, r)} rate={v.rate} firstLabel="Total invested" start={0} /><Assumptions items={[common, spreadNote, "Monthly compounding at a rate equivalent to the annual figure."]} /></>}
      </Calculator>
      <Calculator id="step-up" title="Step-up SIP Calculator" intro="The same monthly plan, but the amount rises by a set percentage each year, for example as your income grows."
        fields={[amount("amount", "Starting monthly amount (₹)"), years("years", "Investment duration (years)"), rate("rate", "Illustrative annual return assumption (%)"), rate("step", "Yearly increase in the monthly amount (%)")]}>
        {(v) => {
          const up = calc.stepUpSip(v.amount, v.years, v.rate, v.step);
          const flat = calc.sip(v.amount, v.years, v.rate);
          const u = up[up.length - 1];
          const f = flat[flat.length - 1];
          const series: Series[] = [
            { name: "Invested, with yearly increase", color: palette.invested, dash: "2 4", width: 3, values: [0, ...up.map((r) => r.invested)] },
            { name: "Value, same amount every year", color: palette.lower, dash: "8 4", width: 3, values: [0, ...flat.map((r) => r.value)] },
            { name: "Value, with yearly increase", color: palette.your, width: 4, values: [0, ...up.map((r) => r.value)] },
          ];
          return <><Totals items={[["Total invested with the increase", inr(u.invested)], ["Illustrative value with the increase", inr(u.value)], ["Illustrative value without the increase", inr(f.value)]]} />
            <LineChart series={series} summary={`Line chart over ${up.length} years comparing a monthly plan with a yearly increase against the same starting amount held flat. The table gives exact figures.`} />
            <Table caption="Year-by-year table" head={["Year", "Monthly amount that year", "Invested", "Illustrative value"]}
              rows={up.map((r) => [r.year, inr(v.amount * Math.pow(1 + v.step / 100, r.year - 1)), inr(r.invested), inr(r.value)])} />
            <Assumptions items={[common, "The monthly amount rises once a year, at the start of each year.", "Whether such increases are affordable depends on your own income and commitments."]} /></>;
        }}
      </Calculator>
      <Calculator id="lump-sum" title="Lump-Sum Calculator" intro="A single amount invested once."
        fields={[amount("amount", "Initial investment (₹)"), years("years", "Duration (years)"), rate("rate", "Illustrative annual return assumption (%)")]}>
        {(v) => <><Growth make={(r) => calc.lumpSum(v.amount, v.years, r)} rate={v.rate} firstLabel="Initial amount" start={v.amount} /><Assumptions items={[common, spreadNote, "Compounded once a year."]} /></>}
      </Calculator>
      <Calculator id="goal" title="Goal Planner" intro="What a monthly contribution might need to be to reach an amount you choose."
        fields={[amount("target", "Target amount (₹)"), years("years", "Years remaining"), amount("existing", "Existing savings (₹, enter 0 if none)", 0), rate("rate", "Illustrative annual return assumption (%)")]}>
        {(v) => {
          const r = calc.goal(v.target, v.years, v.existing, v.rate);
          const path = calc.goalPath(r.contribution, v.years, v.existing, v.rate);
          const series: Series[] = [
            { name: "Total you put in, including existing savings", color: palette.invested, dash: "2 4", width: 3, values: [v.existing, ...path.map((p) => p.invested)] },
            { name: "Illustrative value of the plan", color: palette.your, width: 4, values: [v.existing, ...path.map((p) => p.value)] },
          ];
          const delay = calc.costOfDelay(v.target, v.years, v.existing, v.rate);
          const spread = calc.rateSpread(v.rate);
          return <><Totals items={[["Estimated monthly contribution", inr(r.contribution)], ["Total planned contribution", inr(r.totalContribution)], ["Existing savings could illustratively become", inr(r.existingValue)]]} />
            <LineChart series={series} summary={`Line chart over ${v.years} years of the illustrative value of the plan rising to the target, against the total put in.`} />
            <SmallTable caption="If you start later (the target date stays the same)" head={["When you start", "Monthly amount needed"]}
              rows={delay.map((d) => [ordinal(d.delay), inr(d.contribution)])} />
            <SmallTable caption="If the return assumption is different" head={["Return assumption", "Monthly amount needed"]}
              rows={spread.map((s) => [`${s.label}: ${pct(s.rate)} a year`, inr(calc.goal(v.target, v.years, v.existing, s.rate).contribution)])} />
            <Assumptions items={[common, "Contributions are made at the start of each month.", "The target is not adjusted for inflation. Use the inflation calculator first if needed.", "The tables show how the monthly amount changes with timing and with the return assumption. They are illustrations, not advice."]} /></>;
        }}
      </Calculator>
      <Calculator id="inflation" title="Inflation Calculator" intro="How a cost might change over time."
        fields={[amount("amount", "Current expense or goal amount (₹)"), years("years", "Number of years"), rate("rate", "Inflation assumption (% a year)")]}>
        {(v) => {
          const rows = calc.inflation(v.amount, v.years, v.rate);
          const series = spreadSeries(v.rate, (r) => [v.amount, ...calc.inflation(v.amount, v.years, r).map((x) => x.value)]);
          return <><Totals items={[["Current amount", inr(v.amount)], ["Illustrative future cost", inr(rows[rows.length - 1].value)], ["What today's amount could buy then, in today's terms", inr(calc.purchasingPower(v.amount, v.years, v.rate))]]} />
            <LineChart series={series} summary={`Line chart of how a cost of today's amount might grow over ${v.years} years at three inflation assumptions.`} />
            <Table caption="Annual progression table" head={["Year", "Illustrative cost"]} rows={rows.map((r) => [r.year, inr(r.value)])} />
            <Assumptions items={["One constant inflation rate is applied each year. Actual inflation varies by year and by type of expense.", "The lower and higher lines move your inflation figure by two percentage points. They are not predictions."]} /></>;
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
          const monthlyToGap = calc.goal(r.mid, r.yearsToGo, v.savings, v.preReturnPct).contribution;
          return <><Totals items={[["Illustrative future monthly expense", inr(r.futureMonthly)], ["Estimated retirement-corpus range", `${inr(r.low)} to ${inr(r.high)}`], ["Existing savings could illustratively become", inr(r.savingsAtRetirement)]]} />
            <Bars caption="Amounts at retirement. The corpus bars differ only in the return assumed during retirement."
              items={[
                { label: "Existing savings could grow to", value: r.savingsAtRetirement, color: palette.higher },
                { label: "Corpus estimate if returns in retirement are 1 point higher", value: r.low, color: palette.lower },
                { label: "Corpus estimate at your assumption", value: r.mid, color: palette.your },
                { label: "Corpus estimate if returns in retirement are 1 point lower", value: r.high, color: palette.invested },
              ]} />
            <Totals items={[["Illustrative gap at your assumption", inr(r.gap)], ["Years until retirement", String(r.yearsToGo)], ["Monthly saving that could illustratively close the gap", inr(monthlyToGap)]]} />
            <Assumptions items={[common, `Retirement is ${r.yearsToGo} years away. Expenses rise with your inflation figure and are drawn at the start of each year.`, "The range shows your retirement-period return assumption one percentage point higher and lower.", "The monthly saving uses your return-before-retirement figure and monthly contributions until retirement.", "Healthcare shocks, other income, longevity beyond your figure and money left over are not modelled.", "This is not a recommendation and suggests no product."]} /></>;
        }}
      </Calculator>
      <Calculator id="cost-impact" title="Cost Impact Comparison" intro="How a difference in yearly cost can compound over time. It does not say which product is right for you."
        fields={[amount("amount", "Amount invested (₹)"), years("years", "Duration (years)"), rate("gross", "Illustrative annual return before costs (%)"),
          { key: "costA", label: "Yearly cost of option A (%)", min: 0, max: 5 }, { key: "costB", label: "Yearly cost of option B (%)", min: 0, max: 5 }]}
        check={(v) => (v.costA >= v.gross || v.costB >= v.gross ? "Each yearly cost must be lower than the return before costs." : null)}>
        {(v) => {
          const a = calc.afterCost(v.amount, v.years, v.gross, v.costA);
          const b = calc.afterCost(v.amount, v.years, v.gross, v.costB);
          const la = a[a.length - 1].value;
          const lb = b[b.length - 1].value;
          const series: Series[] = [
            { name: "Amount invested", color: palette.invested, dash: "2 4", width: 3, values: [v.amount, ...a.map((r) => r.invested)] },
            { name: `Option A: cost ${pct(v.costA)} a year`, color: palette.your, width: 4, values: [v.amount, ...a.map((r) => r.value)] },
            { name: `Option B: cost ${pct(v.costB)} a year`, color: palette.lower, dash: "8 4", width: 3, values: [v.amount, ...b.map((r) => r.value)] },
          ];
          return <><Totals items={[["Illustrative value, option A", inr(la)], ["Illustrative value, option B", inr(lb)], ["Difference caused by the cost gap", inr(Math.abs(la - lb))]]} />
            <LineChart series={series} summary={`Line chart over ${v.years} years of the same amount under two different yearly costs.`} />
            <Table caption="Year-by-year table" head={["Year", "Option A", "Option B", "Difference"]} rows={a.map((r, i) => [r.year, inr(r.value), inr(b[i].value), inr(Math.abs(r.value - b[i].value))])} />
            <Assumptions items={[common, "Each yearly cost is deducted from the assumed return every year, as expense ratios effectively are.", "Cost is one input among several. Service, risk, suitability and your own needs matter too.", "The resources section has an article on regular and direct plans for context."]} /></>;
        }}
      </Calculator>
    </div>
  );
}
