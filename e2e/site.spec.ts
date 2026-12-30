import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = ["/", "/about", "/services", "/how-we-work", "/calculators", "/resources", "/resources/what-is-a-mutual-fund", "/faqs", "/contact", "/disclosures", "/privacy", "/terms", "/first-conversation", "/glossary", "/checklists", "/services/mutual-funds", "/services/pms"];

for (const path of pages) {
  test(`${path}: accessible, one h1, no horizontal scroll`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    await expect(page.locator("h1")).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(" | ")}`)).toEqual([]);
  });
}

test("skip link is the first focus stop", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to main content" })).toBeFocused();
});

test("calculator starts empty and shows results", async ({ page }) => {
  await page.goto("/calculators");
  const sip = page.locator("#sip");
  await expect(sip.getByLabel("Illustrative annual return assumption (%)")).toHaveValue("");
  await sip.getByLabel("Monthly investment amount (₹)").fill("1000");
  await sip.getByLabel("Investment duration (years)").fill("2");
  await sip.getByLabel("Illustrative annual return assumption (%)").fill("0");
  await expect(sip.getByText("₹24,000").first()).toBeVisible();
});

test("contact form shows accessible errors", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByLabel("Name", { exact: true })).toBeFocused();
  await expect(page.getByLabel("Name", { exact: true })).toHaveAttribute("aria-invalid", "true");
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test("readiness check gives a reflection without sending anything", async ({ page }) => {
  const posts: string[] = [];
  page.on("request", (r) => { if (r.method() === "POST") posts.push(r.url()); });
  await page.goto("/calculators");
  await page.getByLabel("Within 3 years").check();
  await page.getByRole("button", { name: "See my reflection" }).click();
  await expect(page.getByText(/You may benefit from discussing your goal horizon/)).toBeVisible();
  expect(posts).toEqual([]);
});

test("charts compare scenarios and the year slider updates the readout", async ({ page }) => {
  await page.goto("/calculators");
  const sip = page.locator("#sip");
  await sip.getByLabel("Monthly investment amount (₹)").fill("1000");
  await sip.getByLabel("Investment duration (years)").fill("10");
  await sip.getByLabel("Illustrative annual return assumption (%)").fill("8");
  await expect(sip.getByText("Lower: 6% a year")).toBeVisible();
  await expect(sip.getByText("Higher: 10% a year")).toBeVisible();
  await expect(sip.getByRole("img")).toBeVisible();
  const before = await sip.locator("ul[aria-label^='Figures'] li").nth(2).innerText();
  await sip.getByLabel(/Look at year/).fill("3");
  await expect(sip.getByText("at the end of year 3", { exact: false }).or(sip.locator("ul[aria-label='Figures at the end of year 3']"))).toBeVisible();
  expect(await sip.locator("ul[aria-label^='Figures'] li").nth(2).innerText()).not.toBe(before);
});

test("cost impact and step-up tools give results, and cost validation shows", async ({ page }) => {
  await page.goto("/calculators");
  const cost = page.locator("#cost-impact");
  await cost.getByLabel("Amount invested (₹)").fill("100000");
  await cost.getByLabel("Duration (years)").fill("10");
  await cost.getByLabel("Illustrative annual return before costs (%)").fill("1");
  await cost.getByLabel("Yearly cost of option A (%)").fill("1");
  await cost.getByLabel("Yearly cost of option B (%)").fill("2");
  await expect(cost.getByText("Each yearly cost must be lower than the return before costs.")).toBeVisible();
  await cost.getByLabel("Illustrative annual return before costs (%)").fill("8");
  await expect(cost.getByText("Difference caused by the cost gap")).toBeVisible();
  const step = page.locator("#step-up");
  await step.getByLabel("Starting monthly amount (₹)").fill("1000");
  await step.getByLabel("Investment duration (years)").fill("2");
  await step.getByLabel("Illustrative annual return assumption (%)").fill("0");
  await step.getByLabel("Yearly increase in the monthly amount (%)").fill("10");
  await expect(step.getByText("₹25,200").first()).toBeVisible();
});
