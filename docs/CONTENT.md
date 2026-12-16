# Content management

## Business details
Edit `lib/site.ts`. `arnValidity`, `euin` and `grievanceContact` are `null` until confirmed.

## Biography and published writing
Replace the paragraph marked in `app/about/page.tsx` with the owner-approved biography.
Add a "Published writing" section only once the links are approved. Do not copy from LinkedIn without approval.

## Services, process and FAQs
Edit `lib/services.ts`.

## Articles
Add `content/articles/my-title.mdx`:

```yaml
---
title: "Title"
description: "One sentence."
topic: "Goal Planning"          # must be listed in lib/topics.ts
tags: ["goals"]
author: sridhar-sattiraju       # profiles in lib/authors.ts
date: 2027-01-15
reviewStatus: draft             # draft | pending-owner-review | approved
collection: ss-works            # or serious-money-matters
---
```

- `draft` never appears.
- `pending-owner-review` appears with a label on the preview and is **hidden at launch** (`SITE_INDEXING=true`).
- `approved` always appears. Only the owner approves.

Files are MDX and can run components, so accept them only from trusted authors.
Reading time, RSS (`/resources/rss.xml`) and the sitemap update automatically.

To add "NRI Money Basics" after approval, add it to `lib/topics.ts`.

## Future: Serious Money Matters
Articles with `collection: serious-money-matters` are kept out of this site. A later publication can reuse
the schema in `lib/content.ts` (collections, topics, tags, authors, review status, reading time, RSS).
Do not deploy it or connect `seriousmoneymatters.com` without instruction.

## Wording rules
Never publish assured or risk-free returns, scheme recommendations, buy or sell calls, model portfolios,
market timing, tax-saving guarantees, "best/top/#1", or unverified figures, awards or testimonials.
Never describe SS Works as an investment adviser, fee-only, fiduciary, conflict-free or a portfolio manager.

## Photograph and logo
`npm run assets` regenerates the crops from `scripts/source-portrait.jpg` (crop and resize only).
Adjust the crop numbers in `scripts/make-portraits.mjs` if the photo is replaced.
The logo is `public/brand/ss-works-logo.png` (245 × 91). A larger or vector original would look sharper on high-density screens.
