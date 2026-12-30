/** Pure illustrative maths. Rates are annual percentages entered by the visitor. */
export type YearRow = { year: number; invested: number; value: number };

// Effective monthly rate, so that twelve months equal the entered annual rate.
const monthly = (annualPct: number) => Math.pow(1 + annualPct / 100, 1 / 12) - 1;

/** Value after n months of 1 unit invested at the start of each month. */
function annuityFactor(i: number, n: number) {
  return i === 0 ? n : ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
}

export function sip(amount: number, years: number, annualPct: number): YearRow[] {
  const i = monthly(annualPct);
  return Array.from({ length: years }, (_, k) => {
    const n = (k + 1) * 12;
    return { year: k + 1, invested: amount * n, value: amount * annuityFactor(i, n) };
  });
}

export function lumpSum(amount: number, years: number, annualPct: number): YearRow[] {
  return Array.from({ length: years }, (_, k) => ({
    year: k + 1,
    invested: amount,
    value: amount * Math.pow(1 + annualPct / 100, k + 1),
  }));
}

export function goal(target: number, years: number, existing: number, annualPct: number) {
  const n = years * 12;
  const existingValue = existing * Math.pow(1 + annualPct / 100, years);
  const gap = Math.max(0, target - existingValue);
  const contribution = gap / annuityFactor(monthly(annualPct), n);
  return { contribution, totalContribution: contribution * n, existingValue };
}

export function inflation(amount: number, years: number, ratePct: number) {
  return Array.from({ length: years }, (_, k) => ({ year: k + 1, value: amount * Math.pow(1 + ratePct / 100, k + 1) }));
}

export type RetirementInput = {
  age: number; retireAge: number; monthlyExpense: number; inflationPct: number;
  yearsRetired: number; savings: number; preReturnPct: number; postReturnPct: number;
};

/**
 * Corpus = present value at retirement of yearly expenses that rise with inflation,
 * drawn at the start of each year. The range varies the post-retirement return by 1 point.
 */
export function retirement(r: RetirementInput) {
  const yearsToGo = r.retireAge - r.age;
  const futureMonthly = r.monthlyExpense * Math.pow(1 + r.inflationPct / 100, yearsToGo);
  const corpus = (postPct: number) => {
    const ratio = (1 + r.inflationPct / 100) / (1 + postPct / 100);
    let total = 0;
    for (let t = 0; t < r.yearsRetired; t++) total += futureMonthly * 12 * Math.pow(ratio, t);
    return total;
  };
  const savingsAtRetirement = r.savings * Math.pow(1 + r.preReturnPct / 100, yearsToGo);
  const low = corpus(r.postReturnPct + 1);
  const mid = corpus(r.postReturnPct);
  const high = corpus(Math.max(0, r.postReturnPct - 1));
  return { yearsToGo, futureMonthly, low, mid, high, savingsAtRetirement, gap: Math.max(0, mid - savingsAtRetirement) };
}

export const inr = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(Math.round(n));

/** Compact Indian-style label for chart axes, for example ₹2.5 L or ₹1.2 Cr. */
export function inrShort(n: number) {
  const x = Math.round(n);
  const trim = (v: number) => String(Math.round(v * 100) / 100);
  if (Math.abs(x) >= 1e7) return `₹${trim(x / 1e7)} Cr`;
  if (Math.abs(x) >= 1e5) return `₹${trim(x / 1e5)} L`;
  if (Math.abs(x) >= 1e3) return `₹${trim(x / 1e3)} K`;
  return `₹${x}`;
}

/** The entered return, and the same figure two points lower and higher, for side-by-side comparison. */
export function rateSpread(annualPct: number, gap = 2) {
  const lower = Math.max(0, annualPct - gap);
  const out = [{ label: "Lower", rate: lower }, { label: "Your assumption", rate: annualPct }, { label: "Higher", rate: annualPct + gap }];
  return lower === annualPct ? out.slice(1) : out;
}

/** Monthly investing where the monthly amount rises by stepUpPct once a year. */
export function stepUpSip(amount: number, years: number, annualPct: number, stepUpPct: number): YearRow[] {
  const i = monthly(annualPct);
  let value = 0;
  let invested = 0;
  const rows: YearRow[] = [];
  for (let y = 1; y <= years; y++) {
    const amt = amount * Math.pow(1 + stepUpPct / 100, y - 1);
    for (let m = 0; m < 12; m++) {
      value = (value + amt) * (1 + i);
      invested += amt;
    }
    rows.push({ year: y, invested, value });
  }
  return rows;
}

/** Year-by-year path of a goal plan: existing savings plus the monthly contribution. */
export function goalPath(contribution: number, years: number, existing: number, annualPct: number): YearRow[] {
  const i = monthly(annualPct);
  return Array.from({ length: years }, (_, k) => ({
    year: k + 1,
    invested: existing + contribution * 12 * (k + 1),
    value: existing * Math.pow(1 + annualPct / 100, k + 1) + contribution * annuityFactor(i, (k + 1) * 12),
  }));
}

/** Monthly contribution needed if the plan starts 0, 1, 2 or 3 years later (the target date stays fixed). */
export function costOfDelay(target: number, years: number, existing: number, annualPct: number) {
  return [0, 1, 2, 3]
    .filter((d) => years - d >= 1)
    .map((d) => ({ delay: d, contribution: goal(target, years - d, existing, annualPct).contribution }));
}

/** A lump sum growing at the gross return less a yearly cost. */
export function afterCost(amount: number, years: number, grossPct: number, costPct: number): YearRow[] {
  return lumpSum(amount, years, grossPct - costPct);
}

/** What today's amount might buy in today's terms after the given years of inflation. */
export function purchasingPower(amount: number, years: number, ratePct: number) {
  return amount / Math.pow(1 + ratePct / 100, years);
}
