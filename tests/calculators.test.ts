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
