import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = ["/", "/about", "/services", "/how-we-work", "/calculators", "/resources", "/resources/what-is-a-mutual-fund", "/faqs", "/contact", "/disclosures", "/privacy", "/terms", "/first-conversation", "/how-i-am-paid", "/glossary", "/checklists", "/services/mutual-funds", "/services/pms"];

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
