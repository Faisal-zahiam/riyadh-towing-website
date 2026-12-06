# سطحة الرياض – Riyadh Car Towing Website

Arabic (RTL) marketing site for a flatbed / hydraulic car-towing service in Riyadh.
Built with **Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · Lucide icons**. Fully static — no database, backend, auth or paid APIs.

## Features
- Hero, services (7 cards), 3-step "how it works", why-us, FAQ accordion, contact
- Service-area pages: `/areas/north-riyadh`, `south-riyadh`, `east-riyadh`, `west-riyadh`, `central-riyadh`
- Neighborhood search (Arabic-normalised matching) with per-neighborhood WhatsApp requests
- Request form → validates fields (Saudi mobile, Arabic digits accepted) → opens WhatsApp with a formatted Arabic message to review and send; optional "تحديد موقعي" adds a Google Maps link via browser geolocation
- Floating WhatsApp + call buttons; phone `0530582759` (`tel:+966530582759`, `https://wa.me/966530582759`)
- SEO: per-page titles/descriptions, canonical URLs, Open Graph/Twitter, `LocalBusiness` + `FAQPage` + `BreadcrumbList` JSON-LD (verified facts only — no address, ratings or hours), `sitemap.xml`, `robots.txt`
- Cairo font self-hosted via `@fontsource/cairo`; images are local WebP files in `public/images/` (AI-generated illustrations; brand badges softened)

## Edit content
All business data (phone, services, areas, neighborhoods, FAQ, images) lives in `src/lib/site.ts`.

## Environment variables (optional)
| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Production URL used for canonical, sitemap, OG (default `https://riyadh-towing-website.vercel.app`). Set this when you attach a custom domain. |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Google Search Console HTML-tag verification token. |

## Develop
```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

## Deploy (Vercel)
Import this repo in Vercel (framework preset: Next.js, defaults are fine). Production branch: `main`; every push to `main` deploys automatically.
After adding a custom domain: set `NEXT_PUBLIC_SITE_URL`, redeploy, then submit `/sitemap.xml` in Google Search Console.

## Images
Illustrative AI-generated images in `public/images/` (not photos of the actual fleet). To replace one, overwrite the file with the same name.
