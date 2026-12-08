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
