# Northline Advisory — corporate website

Production-ready marketing website for **Northline Advisory**, a fictional independent strategy, operations and digital consultancy for mid-market companies (London · Amsterdam · New York).

Built with **Next.js 16 (App Router) · TypeScript · Tailwind CSS v4**, fully static, no backend required.

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static production build
npm run start    # serve the production build
npm run lint
```

## What's inside

| Area | Details |
| --- | --- |
| Pages | Home, Services (+ 6 service detail pages), About, Team, Case Studies (+ 6 case study pages with filters), Insights (+ 4 articles), Careers, Contact, Privacy, Terms, custom 404 |
| SEO | Per-page metadata, canonical URLs, Open Graph + Twitter cards, `sitemap.xml`, `robots.txt`, Organization / WebSite / Article JSON-LD, SVG favicon, apple-touch icon, 1200×630 OG image |
| Accessibility | Semantic landmarks, skip link, labelled form controls with inline errors (`aria-invalid`, `aria-describedby`, `role="alert"`), focus-visible rings, keyboard-accessible mobile menu (Escape to close), `prefers-reduced-motion` support |
| Performance | Static prerendering, `next/image` with AVIF/WebP, lazy-loaded imagery, self-hosted fonts via Fontsource (no runtime font requests), no third-party JS |
| Forms | Contact form and newsletter with inline validation, loading states and success confirmation — **demo only, nothing is sent or stored** |
| Map | Self-contained static SVG map of Finsbury Circus (no third-party iframe) with an “Open in Google Maps” link |

## Project structure

```
src/
  app/                    routes (App Router), metadata, sitemap, robots
    services/[slug]/      service detail pages (SSG)
    case-studies/[slug]/  case study detail pages (SSG)
    insights/[slug]/      article pages (SSG)
  components/             header, footer, cards, forms, reveal, static map…
  lib/                    content: services, team, case studies, insights, careers, site config
public/
  images/                 Unsplash photography (downloaded, never hotlinked)
  og/og-image.png         social share image
scripts/
  verify.mjs              Playwright end-to-end verification
  screenshots.mjs         Playwright screenshot capture
  generate-assets.mjs     icon PNG generation
```

## Editing content

All copy lives in typed data files under `src/lib/`:

- `site.ts` — company details, offices, navigation, stats, testimonials
- `services.ts` — six practices, deliverables, approach, engagement models
- `team.ts` — team members, values, timeline, leadership message
- `cases.ts` — six case studies (challenge → approach → outcome)
- `insights.ts` — articles with structured body blocks
- `careers.ts` — open roles, benefits, hiring process

## Forms

Both forms are front-end demonstrations. They validate input, show loading states and a success confirmation, then stop. To connect a real endpoint, replace the `setTimeout` in `src/components/forms.tsx` with a `fetch` to your form service (Formspree, Resend, a serverless route, …).

## Verification & screenshots

With the production server running:

```bash
npm i -D playwright          # once, for the local tooling scripts
node scripts/verify.mjs http://localhost:3000
node scripts/screenshots.mjs https://<your-domain> screenshots
```

`verify.mjs` checks every route (status, H1, images, alt text, console errors, horizontal overflow, reveal animations), crawls internal links, exercises the mobile menu, contact and newsletter validation/success flows, the case-study filter, reduced-motion behaviour and accessibility spot checks.

## Photography

Photography is sourced from Unsplash (free Unsplash License) and stored in `public/images`. People shown are models and do not represent real Northline personnel.

## Deployment

Deployed on Vercel. Any static host works — the build output is fully prerendered.

```bash
vercel --prod
```
