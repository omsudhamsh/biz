# AGENTS.md

Working notes for anyone (human or agent) changing this repository.

## Commands

```bash
npm ci
npm run dev        # Vite dev server, http://localhost:5173
npm run lint       # ESLint, zero warnings allowed
npm run build      # tsc --noEmit + client build + SSR build + prerender
npm run preview    # serve dist/ on http://localhost:4173
```

Always finish with `npm run lint` and `npm run build`. The build fails if the
prerender cannot find the empty `<div id="root"></div>` in `dist/index.html`.

## Architecture

- `src/App.tsx` composes the page inside `LanguageProvider` and
  `LazyMotion features={domAnimation} strict`.
- `src/main.tsx` hydrates when `#root` already has markup (production/prerender)
  and calls `createRoot` otherwise (dev server).
- `src/entry-server.tsx` + `scripts/prerender.mjs` produce the static HTML.
- `src/data/*` is the content source of truth. UI strings live in `src/data/i18n.ts`.
- `src/hooks/*` contains language, theme, reduced-motion, Lenis and scroll helpers.
- `src/lib/*` contains asset URL, phone/WhatsApp, print and checklist helpers.

## Non-negotiable content rules

1. Every service/document/UI string exists in **both** English and Telugu in the
   data files. Never add a one-language string.
2. No hardcoded prices. Services use `price: null`; the UI says
   “Ask at counter / కౌంటర్‌లో అడగండి”. `siteConfig.priceChartEnabled` is `false`;
   `PriceChart` stays unmounted while it is false.
3. Do not trace or embed official government/MeeSeva logo artwork. Only the
   original `BrandMark` and the supplied files in `public/logos/` are used.
4. No backend, analytics, cookies, tracking pixels, or forms that collect Aadhaar
   numbers.
5. Keep the footer disclaimer and charges notice and their
   `// VERIFY with official source` markers. `docsStatus: 'verify'` is internal
   metadata and must never be rendered to visitors.
6. The Urdu word می سیوا carries a `NATIVE SPEAKER TO VERIFY SPELLING` comment.

## Hydration and prerender constraints

The production HTML is prerendered, so the first client render must match the
server render exactly. Do not reintroduce these bugs:

- No `useState(() => window/…)` or direct `localStorage`/`matchMedia` reads in a
  render initializer. The server snapshot is the default; synchronise after mount.
- `useTheme` is an external store (`useSyncExternalStore`) backed by the `dark`
  class; keep the server snapshot `'light'`.
- `usePrefersReducedMotion` uses `useSyncExternalStore` with a `false` server
  snapshot.
- `useLanguage` starts at `'en'` and applies the stored/browser preference in a
  layout effect. Keep this ordering so Telugu users do not cause a mismatch.
- `asset()` normalises the SSR base (`/`) and client base (`./`) to `./`.
- `Reveal` has an `immediate` prop. Hero reveals use it so the LCP text is visible
  in the prerendered HTML; do not remove it without re-running Lighthouse.
- With `LazyMotion strict`, import `m` (not `motion`) in components.

## Fonts and performance

- Inter is self-hosted as a small subset in `public/fonts/`.
- Telugu uses the self-hosted Mandali subset in `public/fonts/`; Urdu uses system fonts.
- It is loaded by the inline `window.load` script in `index.html`, after first
  paint. Do not move that stylesheet into the head or import it from `main.tsx`;
  it previously cost ~2 seconds of simulated FCP.
- Adding full Noto webfonts made Lighthouse mobile performance fall below 90.
  If you add more webfonts, re-run Lighthouse and keep Performance ≥ 90.
- Performance target: **Lighthouse mobile Performance ≥ 90**. Current measured:
  95 (Accessibility 100, Best Practices 100, SEO 100).

## Motion and interaction invariants

- The hero logo cycles Telugu → English → Urdu every 1.5 s (4.5 s cycle) with a
  300–400 ms cross-fade in a fixed-size box. Keep the Hindi/Urdu `lang`/`dir`
  attributes and the stable box size.
- `prefers-reduced-motion` must show the static wordmark and disable Lenis.
- Tap targets are at least 44×44 px. Keep `min-h-[44px]` on new interactive
  elements.
- Telugu prose needs line-height ≥ 1.7; the global `:lang(te) :where(p, li)` rule
  provides 1.75.
- The service modal must keep: focus trap, Escape close, focus restore, scroll
  lock, tab keyboard support, mobile bottom-sheet layout, print/share actions.
- WhatsApp green is `#0e7166` (and its dark variant) to meet AA contrast.

## Print

`printSection('docs' | 'land')` sets `body[data-print-target]` and
`src/styles/print.css` reveals only the matching `[data-print-section]`. Printable
blocks are `.printable`; the land checklist also has `.print-only-panel`. Test
both targets after changing print markup.

## SEO files

`index.html` contains the title, description, Open Graph/Twitter tags and
`LocalBusiness` JSON-LD. `public/sitemap.xml` and `public/robots.txt` use the
placeholder domain `https://deepameeseva.in`. Replace all three before launch.
Opening hours are placeholders and are duplicated in `src/data/business.ts` and
the JSON-LD block; update both together.

## Where to look first

- Content: `src/data/business.ts`, `services.ts`, `landRecords.ts`,
  `otherServices.ts`, `i18n.ts`, `prices.ts`
- Styling: `src/index.css`, `tailwind.config.js`
- Modal/print: `src/components/DocsModal.tsx`, `src/lib/print.ts`,
  `src/styles/print.css`
- Hero/logo: `src/components/TrilingualLogo.tsx`, `src/components/Hero.tsx`
- Deployment: `netlify.toml`, `vercel.json`, `.github/workflows/deploy.yml`
