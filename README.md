# SS Works website

Website for SS Works and Sridhar Sattiraju (AMFI Regd. Mutual Fund Distributor, ARN 284175).
Next.js (App Router), TypeScript, Tailwind CSS, Zod. Hosted on Netlify.

> **No custom domain** is to be connected until the owner says exactly:
> "Connect the custom domain and publish."

## Local setup

Needs Node 22 or later.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. Without Google or email settings the contact form shows an honest error instead of losing the enquiry.

## Checks

```bash
npm run check
```

Accessibility and browser tests need a production build and Google Chrome (or `npx playwright install chromium` and remove `channel` from `playwright.config.ts`):

```bash
npm run test:a11y
```

## Layout

| Path | Contents |
| --- | --- |
| `app/` | Pages, API routes, sitemap, robots, social image |
| `components/` | Shared interface pieces, forms, calculators |
| `lib/` | Business facts, disclosures, validation, lead delivery, calculator maths |
| `content/articles/` | Educational articles (MDX) |
| `public/brand`, `public/images` | Vector logo and portrait crops |

The design system is the colour and type tokens plus the component classes in `app/globals.css`.
No component library is used; native HTML controls provide keyboard and screen-reader support.

## Guides

- [Google Sheets and email setup](docs/GOOGLE_SHEETS.md)
- [Content management](docs/CONTENT.md)
- [Compliance pre-launch checklist](docs/COMPLIANCE_CHECKLIST.md)
- [Deployment and rollback](docs/DEPLOYMENT.md)
