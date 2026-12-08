import { PageHero, RiskNote } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Terms of Use", "Terms for using the SS Works website, its calculators and educational material.", "/terms");

export default function Terms() {
  return (
    <>
      <PageHero eyebrow="Policy" crumb="Terms of Use" path="/terms" title="Terms of Use" lead="Draft for owner and legal review. Last updated December 2026." />
      <div className="wrap section prose max-w-3xl">
        <h2>Information only</h2><p>This website provides general and educational information. It is not personalised investment, tax or legal advice, nor an offer or solicitation to buy or sell any security or product.</p>
        <h2>Calculators and tools</h2><p>Results are illustrations based on your own assumptions. Actual outcomes will differ.</p>
        <h2>No guarantee</h2><p>We take care over accuracy but do not warrant that content is complete or current. Verify details in official documents before acting.</p>
        <h2>External links</h2><p>We are not responsible for the content of other websites.</p>
        <h2>Content</h2><p>The SS Works name, logo, photographs and writing may not be reused without permission.</p>
        <h2>Governing law</h2><p>These terms are governed by the laws of India, with courts at Hyderabad having jurisdiction.</p>
        <RiskNote />
      </div>
    </>
  );
}
