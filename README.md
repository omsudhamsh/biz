# Deepa MeeSeva

A fast, mobile-first, bilingual (English / తెలుగు) website for **Deepa MeeSeva**, a
MeeSeva and online-services centre in Ramareddy, Kamareddy district, Telangana.

The site is fully static. There is no backend, no tracking, no cookies, and no
form that collects Aadhaar numbers or other documents. Prices are intentionally
not listed: every service says “Ask at counter / కౌంటర్‌లో అడగండి”.

## Stack

| Tool | Why |
| --- | --- |
| Vite 5 + React 18 + TypeScript | Static SPA with a prerendered HTML shell |
| Tailwind CSS 3 | Design system, light/dark tokens, print styles |
| Framer Motion (`LazyMotion`) | Logo cross-fades, menu and modal motion |
| Lenis | Smooth wheel scrolling (disabled for reduced-motion users) |
| lucide-react | Icons |
| Playwright / Lighthouse | Local QA only (not shipped) |

## Quick start

Requirements: **Node 20+** and npm.

```bash
npm ci
npm run dev        # http://localhost:5173
npm run build      # type-check, build, prerender dist/index.html
npm run preview    # serve the production build on :4173
npm run lint
```

`npm run build` runs three steps:

1. `vite build` – client bundle into `dist/`
2. `vite build --ssr src/entry-server.tsx` – temporary SSR bundle in `dist-ssr/`
3. `node scripts/prerender.mjs` – injects the rendered page into `dist/index.html`

The prerendered HTML is hydrated on the client. This keeps the first
contentful paint fast and gives search engines real content without JavaScript.
The build is fully static; `dist/` can be hosted anywhere.

## Content map

Everything the owner is likely to edit lives in `src/data/`:

| File | Contents |
| --- | --- |
| `src/data/business.ts` | Name, phones, WhatsApp, address, map, logo paths, hours, footer notices, `siteConfig` |
| `src/data/services.ts` | The eight certificate/welfare services, tabs, document lists, notes |
| `src/data/landRecords.ts` | Bhu Bharathi groups and the land-record checklist |
| `src/data/otherServices.ts` | PAN, ePASS biometrics, and other counter services |
| `src/data/i18n.ts` | All interface strings in English and Telugu |
| `src/data/prices.ts` | All-null price placeholders (see below) |
| `src/data/types.ts` | Shared types, including `LocalizedString` |

Rules for content:

- **Every user-visible name and document must exist in both languages.** Add the
  Telugu string next to the English string in the same data file.
- **Do not add prices** unless the owner confirms them. `siteConfig.priceChartEnabled`
  is `false`; the fee chart stays hidden until the owner asks for it.
- Anything marked `// VERIFY with official source` (footer disclaimer, charges
  notice, document lists) must be checked before launch.
- Do not copy or trace the official MeeSeva/government logo. The site uses an
  original `BrandMark` and the supplied logo image files in `public/logos/`.

### Opening hours

Opening hours are a **placeholder** and appear in two places:

- `src/data/business.ts` → `hours`
- the `LocalBusiness` JSON-LD block in `index.html` (`openingHoursSpecification`)

Update both together, or remove the structured-data hours until they are known.

## Assets and fonts

- `public/logos/` – original logo files (modern webp for the navbar, English webp
  for the hero/social image, Telugu webp for the footer).
- `public/fonts/` – a **subset of Inter** (Latin) generated from Google Fonts and
  licensed under the SIL Open Font License; see `public/fonts/OFL.txt`.
- Telugu and Urdu deliberately use system fonts (`Noto Sans Telugu`, `Gautami`,
  `Nirmala UI`, `Noto Nastaliq Urdu`, `Urdu Typesetting`, …). Loading the full
  Telugu/Urdu webfonts pushed Lighthouse mobile performance below the 90 target;
  system fonts keep text native and fast. The font stacks are in
  `tailwind.config.js` and the inline head styles in `index.html`.

The small Inter stylesheet is injected after `window.load` (see the inline script
in `index.html`) so it never blocks first paint.

## Accessibility and motion

- Semantic landmarks, one `h1`, visible focus rings, 44 px tap targets.
- The service modal traps focus, closes on Escape, restores focus, and exposes
  tabs with proper `role="tab"` semantics. It is code-split.
- The trilingual logo cycles Telugu → English → Urdu every 1.5 s in a fixed-size
  box. With `prefers-reduced-motion: reduce` it renders a static, accessible
  wordmark instead.
- Lenis is skipped entirely for reduced motion; native scrolling and anchor
  offsets still work.
- Telugu prose uses `line-height: 1.75` for stacked diacritics.
- Light and dark themes follow the OS by default; an explicit choice is stored in
  `localStorage` (`dm-theme`). Language choice is stored in `dm-lang`.

## Print

Two printable checklists exist:

- Documents modal → “Print / save checklist”
- Land records section → “Print checklist”

`src/lib/print.ts` sets `body[data-print-target]`, and `src/styles/print.css`
shows only the matching `[data-print-section]`. The printout includes the
service name, document list, address, and phone numbers. No Aadhaar numbers are
ever collected or printed.

## Quality gates

Verified locally before hand-off:

- `npm run lint` – no warnings
- `npm run build` – no TypeScript errors, prerender succeeds
- Lighthouse mobile (simulated, Chrome headless):
  **Performance 95, Accessibility 100, Best Practices 100, SEO 100**
- No horizontal overflow at 360, 390, 768, 1024, or 1440 px
- No hydration errors in light, dark, Telugu, Android-UA, or reduced-motion modes
- All eight service modals open with focus trapped; ESC closes; Telugu and English
  document counts verified (Kalyana Lakshmi: 13 bride / 5 groom)
- Print targets verified for both checklists

The generated Lighthouse/Playwright evidence lives in `shots/` (git-ignored).

## Deployment

Build output is `dist/`. The app uses `base: './'`, so it also works from a
sub-path such as a GitHub Pages project site.

### Netlify

`netlify.toml` is included. Connect the repository and Netlify will run
`npm run build` and publish `dist`.

### Vercel

`vercel.json` is included. Import the repository; the build command and output
directory are already configured.

### GitHub Pages

`.github/workflows/deploy.yml` builds and deploys on every push to `main`.
Enable **Settings → Pages → Build and deployment → GitHub Actions** once.

### Custom domain

The placeholder domain `https://deepameeseva.in` is used in:

- `index.html` canonical/Open Graph URLs and `LocalBusiness` JSON-LD
- `public/sitemap.xml`
- `public/robots.txt`

Replace all of them with the real domain before launch.

## Open items for the owner

These are intentionally left for confirmation:

1. **Opening hours** – placeholder 9:00–19:00, Monday–Saturday.
2. **Prices / service charges** – not published; UI says “Ask at counter”.
3. **Urdu spelling** of می سیوا – marked `NATIVE SPEAKER TO VERIFY SPELLING` in
   `src/components/TrilingualLogo.tsx`.
4. **OBC / EBC / PAN / ePASS document lists** – current lists are marked
   `docsStatus: 'verify'` in code and must be checked against the latest official
   requirements.
5. **Shop photos** – not included yet; add real photos of the counter and
   storefront when available.
6. **Domain and phone/WhatsApp numbers** – confirm before publishing SEO metadata.
