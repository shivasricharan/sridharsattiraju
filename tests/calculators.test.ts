import { describe, expect, it } from "vitest";
import { goal, inflation, lumpSum, retirement, sip } from "@/lib/calculators";

describe("calculators", () => {
  it("SIP with zero return equals the amount invested", () => {
    expect(sip(1000, 2, 0).at(-1)).toEqual({ year: 2, invested: 24000, value: 24000 });
  });
  it("lump sum and inflation compound annually", () => {
    expect(lumpSum(100000, 2, 10).at(-1)!.value).toBeCloseTo(121000, 6);
    expect(inflation(100, 2, 10).at(-1)!.value).toBeCloseTo(121, 6);
  });
  it("goal contribution reaches the target when fed back into the SIP maths", () => {
    const g = goal(1_000_000, 10, 100_000, 8);
    expect(g.existingValue + sip(g.contribution, 10, 8).at(-1)!.value).toBeCloseTo(1_000_000, 4);
  });
  it("goal asks for nothing when savings already cover it", () => {
    expect(goal(1000, 5, 5000, 0).contribution).toBe(0);
  });
  it("retirement corpus equals plain expenses when return matches inflation", () => {
    const r = retirement({ age: 40, retireAge: 60, monthlyExpense: 1000, inflationPct: 6, yearsRetired: 20, savings: 0, preReturnPct: 8, postReturnPct: 6 });
    expect(r.futureMonthly).toBeCloseTo(1000 * 1.06 ** 20, 6);
    expect(r.mid).toBeCloseTo(r.futureMonthly * 12 * 20, 4);
    expect(r.low).toBeLessThan(r.mid);
    expect(r.high).toBeGreaterThan(r.mid);
  });
});

import { afterCost, costOfDelay, goalPath, inrShort, purchasingPower, rateSpread, stepUpSip } from "@/lib/calculators";

describe("calculators: comparison helpers", () => {
  it("step-up of zero matches a flat SIP", () => {
    expect(stepUpSip(1000, 5, 8, 0).at(-1)!.value).toBeCloseTo(sip(1000, 5, 8).at(-1)!.value, 6);
  });
  it("step-up invests more in later years", () => {
    const r = stepUpSip(1000, 2, 0, 10);
    expect(r[1].invested).toBeCloseTo(12000 + 13200, 6);
  });
  it("goal path ends at the target when the contribution comes from goal()", () => {
    const g = goal(500000, 5, 50000, 8);
    expect(goalPath(g.contribution, 5, 50000, 8).at(-1)!.value).toBeCloseTo(500000, 4);
  });
  it("starting later never lowers the monthly amount needed", () => {
    const d = costOfDelay(1_000_000, 10, 0, 8);
    expect(d.length).toBe(4);
    for (let i = 1; i < d.length; i++) expect(d[i].contribution).toBeGreaterThan(d[i - 1].contribution);
    expect(costOfDelay(1000, 2, 0, 8).length).toBe(2);
  });
  it("a higher yearly cost leaves less money", () => {
    expect(afterCost(100000, 20, 8, 1.5).at(-1)!.value).toBeLessThan(afterCost(100000, 20, 8, 0.5).at(-1)!.value);
    expect(afterCost(1000000, 20, 8, 1).at(-1)!.value).toBeCloseTo(3869684.46, 0);
  });
  it("spread brackets the entered rate and clamps at zero", () => {
    expect(rateSpread(8).map((s) => s.rate)).toEqual([6, 8, 10]);
    expect(rateSpread(1).map((s) => s.rate)).toEqual([0, 1, 3]);
    expect(rateSpread(0).map((s) => s.rate)).toEqual([0, 2]);
  });
  it("purchasing power and short labels", () => {
    expect(purchasingPower(106, 1, 6)).toBeCloseTo(100, 6);
    expect(inrShort(250000)).toBe("₹2.5 L");
    expect(inrShort(12000000)).toBe("₹1.2 Cr");
    expect(inrShort(800)).toBe("₹800");
  });
});
