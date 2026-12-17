# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Marketing site for **MANY WASH AND GO** (mobile car washing first, plus office / conference room / public space / sofa & rug cleaning). Static site built with **Astro 7** (`output: static`), TypeScript, scoped CSS. All user-facing text is **French**; the owner communicates in French.

## Commands

- `npm run dev`: dev server on http://localhost:4321. Also defined in `.claude/launch.json` as `many-wash` for the preview pane.
- `npm run build`: builds to `dist/`. This is the only check: there are no tests and no linter, so run a build after every change and confirm `13 page(s) built`.
- `npm run preview`: serves the built `dist/`.

## Architecture

- **Single source of content: `src/data/site.ts`.**
  - Contains: contact info and socials (`site`), `whatsappLink(text?)`, the `services` array (drives `/services/[slug]/` pages, home cards, footer and quote form options), `carPackages` (Confort / Premium / Prestige), `carExtras` and `reviews`.
  - Change content here, not in markup.
  - `vehicules` must stay first in `services`: car washing is the core business and is deliberately put forward everywhere.
- **Pages:**
  - `src/pages/services/[slug].astro` renders every service from `services` via `getStaticPaths`.
  - Photos for each service come from a `photos` map at the top of that file: a hero image, an optional `gallery`, and optional `position` for `object-position`.
  - A service without an entry there falls back to the `ServiceVisual` placeholder.
- **Layout:** `src/layouts/Layout.astro` wraps every page. It renders the header, footer and floating WhatsApp button, plus the SEO/OG tags and LocalBusiness JSON-LD.
- **Scroll reveal convention:**
  - Elements with class `.reveal` start hidden (`src/styles/global.css`). A script in `Layout.astro` adds `.is-visible` when they scroll into view.
  - Never put `.reveal` on hero / above-the-fold content: it causes a fade-in flash on load.
- **Animated home sections are self-contained components.** Each one has its own `<script>` and its own scoped `<style>`:
  - `HeroCar`: canvas foam, typewriter title, ripple on click.
  - `CarPricing`: per-offer themes, price counter. It also injects `.has-pfx` on its parent `<section>` to own that section's background.
  - `VideoShowcase`: one video plays at a time, 3D tilt.
  - `WhyUs`: canvas molecule network.
  - `Reviews`: infinite marquee. Reviews are rendered twice; the copy is `aria-hidden`.
  - Inline in `index.astro`: the `.ox` "Nous nettoyons aussi" section and the contracts block.
- **Rules for these animated components:**
  - Respect `prefers-reduced-motion`.
  - Pause canvas loops when the section is off-screen (IntersectionObserver).
  - Restrict tilt and hover effects to `(hover: hover) and (pointer: fine)`.
  - Use `overflow: clip` (not just `hidden`) on blocks whose decorations extend past their edges. Otherwise `scrollIntoView` / focus can scroll the block sideways.
- **Styling:**
  - Design tokens live at the top of `src/styles/global.css`, from the logo palette: navy `#0a1f5c`, blue-700 `#0b3d91`, blue `#1257c7`, sky `#4fc3f7`.
  - Font: Plus Jakarta Sans.
  - Styles are scoped by default. To style markup rendered by a child component (e.g. `<Icon>` SVGs), use `:global(...)` inside a scoped selector.
- **Images:**
  - Put them in `src/assets/images/` and render them with `astro:assets` `<Image>` (compressed to webp at build).
  - The dev server caches image metadata by filename: when replacing a photo, use a **new filename** rather than overwriting.
  - Stock photos come from Pexels (free commercial license).
- **Videos:**
  - Served as-is from `public/assets/illustration-{1,2,3}.mp4`.
  - They are vertical (9:16) phone videos: display them uncropped.
  - Originals before ffmpeg enhancement are kept in `videos-originales/` (not published).
- **Quote form (`src/pages/devis.astro`):**
  - Posts to the Cloudflare Pages Function `functions/api/devis.js`, which re-validates every field server-side (origin, size, lengths, formats, consent), applies the anti-spam rules (honeypot `bot-field`, `_t` timestamp ≥ 3 s, > 2 links) and emails the request through Resend. Success → 303 to `/merci/`; failure → `/devis/?erreur=1` (the page shows an alert). Bots are silently sent to `/merci/`.
  - Needs Cloudflare env vars `RESEND_API_KEY` (secret), optional `DEVIS_TO`, `DEVIS_FROM`. Keep client and server rules in sync. It only works once deployed (or with `wrangler pages dev`).
  - Its WhatsApp button builds the same message client-side and works everywhere.
  - Query params `?service=<slug>&formule=<name>` preselect the form.

## Content rules

- Don't add claims the owner hasn't confirmed: guarantees, "biodégradable", "client vérifié", certifications, city names, numbers.
- Reviews in `site.ts` should be real customer feedback. Flag any text you write yourself so the owner can validate it.

## Deployment

Cloudflare Pages (connected to the GitHub repo): build command `npm run build`, output dir `dist`, `functions/` is picked up automatically. HTTPS and the www → bare-domain redirect are set in the Cloudflare dashboard (Always Use HTTPS, a Redirect Rule), not in code. Domain: `manywashandgo.cd` (also set as `site` in `astro.config.mjs`).

## Compliance & SEO plumbing

- `public/_headers` (Cloudflare Pages format): security headers (HSTS, CSP, X-Frame-Options, COOP, etc.) and cache rules. **When adding a third-party script, image or font host, update the `Content-Security-Policy`**, or the browser will block it in production.
- Legal pages: `mentions-legales`, `politique-de-confidentialite` and `cgu` share `src/components/LegalPage.astro`. Company identifiers live in `legal` in `site.ts`; empty fields are hidden, never invented.
- `CookieConsent.astro`: the site sets no cookie until the visitor accepts. GA4 loads only after consent, and only if `integrations.gaMeasurementId` is set. Any `[data-open-consent]` element reopens the banner. Any new tracking tool must be gated the same way.
- `integrations.googleSiteVerification` in `site.ts` renders the Search Console meta tag.
- Sitemap: generated by `@astrojs/sitemap`, with `merci` and `404` excluded. Pages that must stay out of Google pass `noindex` to `Layout`.
- Fonts: self-hosted through `@fontsource-variable/plus-jakarta-sans`. No Google Fonts calls.
- Icons and the social preview live in `public/`: `favicon.ico`/`.svg`, `apple-touch-icon.png`, `icon-192/512.png`, `og-image.jpg` (1200×630). They were generated once with sharp; regenerate them if the logo changes.
- Quote form: `novalidate` with custom JS validation (inline French error messages, `aria-invalid`), a required consent checkbox, and an anti-spam layer (honeypot, a 3-second minimum, more than 2 links rejected), enforced again in `functions/api/devis.js`.
- Contrast: white text needs at least 4.5:1. `--whatsapp` was darkened to `#15803d` for this reason, and sky `#4fc3f7` backgrounds use navy text, never white.
- CSP has no `'unsafe-inline'` for scripts: `vite.build.assetsInlineLimit: 0` in `astro.config.mjs` keeps every script and font in a separate file. Never add inline `<script>` (except `application/ld+json`) or `on*=` handlers, or they will be blocked in production.
- `package.json` `overrides` pins `css-what` to a patched version (npm audit). Run `npm audit` after dependency updates.
- `public/.well-known/security.txt` (RFC 9116): renew its `Expires` date before end of 2027.
