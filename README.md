# Helpers Avenue website (rebuild)

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4. All 17 pages from the current site, with the same URLs (`/about/`, `/specialist-supported-living/` …) so links and search rankings carry over.

## Run it

```bash
npm install
npm run fetch-assets   # pulls the full-resolution photos + SVG logo from the current site into /public
cp .env.example .env.local   # add RESEND_API_KEY etc.
npm run dev            # http://localhost:3000
npm run build && npm start
```

Deploy: push to GitHub and import into Vercel (the Privacy Notice already names Vercel, Resend and HubSpot). Set the env vars from `.env.example`.

> The photos in `/public/images` are screen-resolution captures for the preview. Run `npm run fetch-assets` once, then set `USE_SVG_LOGO = true` in `src/content/site.ts`.

## Where to edit things

| What | File |
|---|---|
| Phone, email, address, company / ICO numbers, CQC rating, Registered Manager | `src/content/site.ts` |
| The five service pages (all copy, sections, FAQs, example cards) | `src/content/services.ts` |
| Every FAQ on the site | `src/content/faqs.ts` |
| Accommodation listings (add photos, features, status, last-updated date) | `src/content/properties.ts` |
| Other pages | `src/app/<page>/page.tsx` |
| Colours, fonts, spacing | `src/app/globals.css` (`@theme`) |

Headings use `*stars*` for the serif-italic accent: `"Who may *benefit?*"`.

## Colours (v3)

Deep indigo `#5140c4` (headings, links, trust), coral `#ff8a6b` (buttons and highlights), lavender mist `#f6f5fc` and warm off-white `#fdf9f6` backgrounds, indigo-black ink `#1c1840`. All tokens live in `src/app/globals.css`; Tailwind names stay `brand`, `gold` (coral), `mint` (lavender), `sand`, `ink`. The CQC "Good" green is kept as the regulator's own colour.

## What's new compared with the current site

- **Desktop navigation** with a services mega-menu (the old site only had a hamburger), plus a full-screen mobile menu.
- **Instant site search** (⌘K or `/`) across every page, section and FAQ, keyboard-navigable.
- **"Find the right support"** on the home page: three questions → a suggested service, then pre-fills the enquiry form.
- **Adaptive two-step enquiry form**: fields change for family / professional / cleaning enquirers, inline validation with plain-English errors, honeypot, success screen. Contact-page cards and every service page pre-select the right form.
- **Working enquiry API** (`/api/enquiry`): zod validation, rate limit, emails via Resend, optional HubSpot contact.
- **Accommodation cards** ready for real photos, status badges and "last updated" dates; tasteful drawn placeholders until photos exist.
- **SEO**: per-page titles/descriptions/OG images, canonical URLs, `sitemap.xml`, `robots.txt`, JSON-LD (LocalBusiness, Service, FAQPage, BreadcrumbList).
- **Accessibility**: skip link, focus rings, keyboard menus, pausable slideshow with progress, reduced-motion support, illustration cards hidden from screen readers (as the accessibility statement promises), print stylesheet.
- **Privacy kept honest**: fonts self-hosted, no cookies, no trackers, no third-party map embed (schematic map instead), matching the Cookie Notice.
- Security headers, sticky mobile Call / Enquire bar, scroll-spy "On this page" on service and legal pages, custom 404.

## Needs the client's sign-off before go-live

The current site marks these as drafts: accommodation details and housing model, safeguarding and complaints wording, Privacy / Cookie / Accessibility notices. FAQ answers were copied from the live site's collapsed FAQs; a few on the home page were lightly reworded, so check them against her source copy.
