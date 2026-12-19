# Vortex Creative Studio

A responsive marketing website for **Vortex Creative Studio**, a creative web design studio helping small businesses, authors, and growing brands stand out online. The studio combines clean design, smart strategy, and friendly service across three service pillars: **Website Design**, **Author Website**, and **Digital Experience**.

The visual direction is a hybrid of dark-premium and light-editorial: large typography, generous spacing, restrained violet accents, self-hosted fonts, original CSS-built website mockups, and subtle motion that respects `prefers-reduced-motion`.

> **Current status:** the front end is complete and production-buildable, with the confirmed Render production URL `https://vortexcreativestudio.onrender.com`. Contact form delivery uses the studio's Formspree endpoint `https://formspree.io/f/mpprjrvw` by default, with the honest email/WhatsApp fallback if delivery is unavailable. Submit a real test enquiry after deployment to confirm messages arrive in the studio inbox.

---

## Tech stack

| Layer | Technology |
| --- | --- |
| UI | React 19 + TypeScript |
| Build | Vite 8 (`@vitejs/plugin-react`) |
| Styling | Tailwind CSS v4 (CSS-first `@theme` tokens, `@tailwindcss/vite`) |
| Motion | Framer Motion (page transitions, reveals, entrance motion, reduced-motion handling) |
| Routing | React Router (lazy-loaded page routes + 404) |
| Icons | Lucide React |
| Forms | React Hook Form + Zod (`@hookform/resolvers`) |
| Fonts | Self-hosted variable fonts via Fontsource: Space Grotesk, Playfair Display, Inter |
| Linting | oxlint |

---

## Quick start

**Requirements:** Node.js `20.19+` or `22.12+` (Vite 8 engine range) and npm. Developed and tested on Node `24.16.0` with npm `11.13.0`.

```bash
npm install
npm run dev       # http://localhost:5173
```

The app runs without a `.env` file: the confirmed Render URL and Formspree endpoint are built-in defaults. Copy `.env.example` to `.env` only to override them locally.

### Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server with HMR. |
| `npm run build` | Type-check (`tsc -b`) and build the production bundle to `dist/`. |
| `npm run preview` | Serve the built `dist/` locally for production checks. |
| `npm run lint` | Run oxlint across the project. |

---

## Routes

| Route | Page |
| --- | --- |
| `/` | Home: motto hero, intro, three service pillars, three featured concept projects, Why Vortex, process, final CTA. |
| `/website-design` | Services overview with anchored pillars (`#website-design`, `#author-website`, `#digital-experience`), quote-based enquiry (`Request a Quote`), site types, process, concept demos, FAQs. |
| `/portfolio` | Concept portfolio with type filters (All concepts / Websites / Landing pages) and deep-linkable projects (`#fiction-author-portfolio`, `#book-launch-landing-page`, `#growing-brand-website`). |
| `/about` | Studio positioning, who we are, beliefs, who we help, and how we work. |
| `/contact` | Contact methods, validated enquiry form, and what happens next. Supports `?service=website-design`, `author-website`, `digital-experience`, or `general` to preselect the service. |
| `*` | Custom 404 page (`noindex, nofollow`) with links back to key pages and direct contact options. |

Home and the 404 page are in the initial bundle; the other pages are lazy-loaded route chunks wrapped in an accessible Suspense fallback. Page transitions are keyed by pathname with `AnimatePresence`.

---

## Environment variables

The production defaults are built into the code, so no environment variables are required. Copy `.env.example` to `.env` to override them locally, and set optional overrides in your hosting provider's build settings.

| Variable | Default | Purpose |
| --- | --- | --- |
| `VITE_SITE_URL` | `https://vortexcreativestudio.onrender.com` | Public origin used by `src/lib/seo.ts` for canonical, Open Graph and Twitter URLs. No trailing slash is required. Change only if moving to a confirmed custom domain. |
| `VITE_CONTACT_FORM_ENDPOINT` | `https://formspree.io/f/mpprjrvw` | Public Formspree endpoint used for contact form delivery. Override it to use another form, or set it blank to force the built-in email/WhatsApp fallback. |

Notes:

- Only `VITE_`-prefixed variables are exposed to the browser. A Formspree form ID is public by design, so it appears in the built JavaScript; **never** put secrets, SMTP passwords, or private API keys in `VITE_` variables.
- Vite inlines these values at **build time**. After changing them, rebuild/redeploy; restart the dev server for local changes to apply.
- `getContactEndpoint()` in `src/lib/contact.ts` uses the studio Formspree endpoint when `VITE_CONTACT_FORM_ENDPOINT` is omitted, honors an override when set, and activates the fallback when it is set to a blank value.
- The confirmed Render URL is the built-in fallback in `src/lib/seo.ts` and is also used in the static HTML and SEO files. If you move to a custom domain, update `VITE_SITE_URL` and the static files that Vite does not process. See [SEO and launch checklist](#seo-and-launch-checklist).

---

## Contact form

Implemented in `src/components/sections/ContactForm.tsx` (form UI, React Hook Form + Zod schema, feedback panels) with submission and fallback-link helpers in `src/lib/contact.ts`.

### Fields

| Field | Required | Notes |
| --- | --- | --- |
| Full name | Yes | 2–100 characters. |
| Email address | Yes | Valid email format, up to 200 characters. |
| Service interested in | Yes | `Website Design`, `Author Website`, `Digital Experience`, or `General Enquiry`. |
| Business, project, or book name | No | Up to 150 characters. |
| Message | Yes | 20–2,500 characters, with a live character counter. |
| Company (hidden) | No | Honeypot field (`company`), hidden from visitors and removed from keyboard tab order. |

Validation uses React Hook Form with Zod, inline `role="alert"` field errors linked through `aria-describedby`, and focus on the first invalid field. The submit button is disabled with a spinner and `aria-busy` while a request is in flight.

### Submission behaviour

The form decides what to show based only on the real result returned by `submitContactForm`:

| Condition | What the visitor sees |
| --- | --- |
| Endpoint disabled (`VITE_CONTACT_FORM_ENDPOINT` set blank) | **“Almost there — nothing was sent yet.”** — clearly states nothing was submitted, and offers prefilled **Open email draft** and **Send on WhatsApp** links. Going back to the form keeps everything the visitor typed. |
| Endpoint returns a 2xx response | **“Message sent.”** confirmation with the sender's name, focus moved to the confirmation card, and the form reset. |
| Endpoint returns a non-2xx response | **“Message not sent.”** with a clear error detail from the response JSON when available (for example, the first `errors[0].message`), otherwise a generic delivery message. Prefilled fallback links are shown and details are kept. |
| Network failure / endpoint unreachable | **“Message not sent.”** explaining the form service could not be reached and suggesting a connection check. Prefilled fallback links are shown and details are kept. |

It never reports success unless the configured endpoint responds with an OK status.

### Request format

The endpoint receives a `POST` with `Content-Type: application/json` and `Accept: application/json`:

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "service": "Website Design",
  "project": "Alder & Stone",
  "message": "We need a clean, welcoming website for our small business.",
  "_subject": "New enquiry: Website Design — Jane Doe",
  "_gotcha": ""
}
```

- `service` is the human-readable label: `Website Design`, `Author Website`, `Digital Experience`, or `General Enquiry`.
- `project` is `"Not provided"` when the optional business/project/book field is left blank.
- `_subject` and `_gotcha` follow Formspree conventions; other services may ignore them. The hidden `company` honeypot blocks automated fills before sending, and the payload also carries `_gotcha` for Formspree's server-side spam check.
- Fallback links use `mailto:vortex.webstudio3@gmail.com` and `https://wa.me/2349072837245` with the subject/message prefilled from the visitor's entries.

### Formspree endpoint

The studio's Formspree endpoint is `https://formspree.io/f/mpprjrvw`. It is the built-in default in `src/lib/contact.ts` and `.env.example`, so no hosting environment variable is required for delivery.

To replace or rotate the form later:

1. Create or select a form in [Formspree](https://formspree.io/) and copy its endpoint, e.g. `https://formspree.io/f/your-form-id`.
2. Update `DEFAULT_CONTACT_ENDPOINT` in `src/lib/contact.ts` and `.env.example`, or set `VITE_CONTACT_FORM_ENDPOINT` in the host's build environment.
3. Rebuild and redeploy.
4. Submit a real test enquiry through `/contact` and confirm the email arrives in the studio inbox; also test a network error if practical.
5. If Formspree restricts allowed domains, add `vortexcreativestudio.onrender.com`.

A Formspree form ID is a public endpoint by design, so it appears in the built JavaScript. This is normal for static form services; use the provider's spam controls and keep secrets out of the repo. If you use a different service, it needs to accept JSON `POST` requests and allow CORS from your site's origin, or you can adjust the request shape in `src/lib/contact.ts`.

---

## Portfolio integrity and adding genuine work later

The current portfolio contains **three original concept demonstrations only**:

1. **Fiction Author Portfolio** — illustrative author website concept.
2. **Book Launch Landing Page** — illustrative launch landing page concept.
3. **Growing Brand Website** — illustrative small-business website concept.

Each concept uses fictional names and content for illustration only (for example Alder & Stone, Mara Lane, and Morrow & Co.). None represents a real client.

Guardrails built into the site:

- Every concept is labelled **Concept Project** next to the visual and throughout the portfolio, featured-work section, page metadata, and disclaimer copy.
- No fictional client engagements, testimonials, statistics, ratings, conversion data, awards, results, prices, founder bios, or years of experience exist anywhere in the site.
- Website design is enquiry-based (**Request a Quote** / **Start a Project**) with no invented packages or prices.
- Fictional demo names are clearly illustrative and are never presented as clients.

The portfolio data lives in `src/data/site.ts` (`PROJECTS`). Each project has `status: 'concept' | 'client'`, `statusLabel`, optional `client`, `category`, `visual`, and `contactService`. The showcase card renders `statusLabel` and the optional `client`. `FeaturedWork` also renders `project.statusLabel`.

When genuine client work can be added truthfully:

1. Append an entry to `PROJECTS` with `status: 'client'`, `statusLabel: 'Client project'`, the real client name (with permission), and only verified descriptions.
2. `ProjectVisual` currently draws original CSS mockups (`portfolio`, `launch`, `business`). To show a real screenshot, extend `ProjectVisual` (or the showcase/card) to accept an image with descriptive alt text instead of a mockup kind.
3. Review the concept-specific copy and labels, which intentionally assume only concepts today: the Featured Work heading/description/CTA, the Portfolio hero, disclaimers, filter labels, screen-reader count text, and SEO title/description. Update them to reflect mixed or client work when that becomes true.
4. Filters live in `src/pages/PortfolioPage.tsx` (`FILTERS`) and map to `ProjectCategory` (`website` / `landing`). Extend both if new categories are needed.
5. Never add unverifiable results, fabricated quotes, or invented metrics.

---

## SEO and launch checklist

Implemented:

- Per-page `<title>`, meta description, canonical link, Open Graph and Twitter metadata via `src/components/ui/Seo.tsx` and `src/lib/seo.ts`.
- Custom 404 page with `noindex, nofollow`.
- Static defaults in `index.html` (including `Organization` JSON-LD, favicons, manifest, Open Graph image and a `<noscript>` contact fallback).
- `public/robots.txt`, `public/sitemap.xml`, `public/site.webmanifest`.
- `public/og-image.jpg`, generated at `1200×630`.
- Semantic landmarks (`header`, `main`, `section`, `footer`), one `h1` per page, labelled navigation and controls, skip link, descriptive alt text, lazy-loaded non-critical images, and reduced-motion support.

The confirmed production origin is `https://vortexcreativestudio.onrender.com`. It is already set in the runtime SEO fallback (`src/lib/seo.ts`), `index.html` (canonical, `og:url`, `og:image`, `twitter:image`, JSON-LD `url` and `logo`), `public/robots.txt` (`Sitemap:` line), and `public/sitemap.xml`.

Launch and future domain changes:

1. Set `VITE_SITE_URL=https://vortexcreativestudio.onrender.com` in `.env` and in the host's build environment for clarity; if a custom domain is confirmed later, update it in both places and in the files below.
2. Keep `index.html` in sync (canonical, `og:url`, `og:image`, `twitter:image`, JSON-LD `url` and `logo`).
3. Keep `public/robots.txt` (`Sitemap:` line) and every `<loc>` in `public/sitemap.xml` in sync.
4. Update sitemap `lastmod` dates when content changes.
5. Replace `public/og-image.jpg` if you want a different social preview image (keep it `1200×630`).
6. After each deployment, confirm the live canonical/OG URLs and deep-link routing, then submit the sitemap in Search Console.

**Note on social crawlers:** route-level metadata is applied on the client after JavaScript loads. Most social preview scrapers do not execute JavaScript, so they will read the static defaults in `index.html` (for example, the home title/description and static OG image). If rich per-route social cards matter later, add a prerender/SSG step or populate static HTML per route at build time.

---

## Deployment

The site is a static single-page application deployed as a Render Static Site at `https://vortexcreativestudio.onrender.com`. Use build command `npm ci && npm run build`, output directory `dist`, and Node `20.19+` or `22.12+` (`NODE_VERSION=22.12.0` works). The confirmed origin and Formspree endpoint are built-in defaults, so no environment variables are required; set `VITE_SITE_URL`, `VITE_CONTACT_FORM_ENDPOINT`, or both only to override those defaults.

SPA routing must be configured on the host so deep links such as `/website-design`, `/portfolio#growing-brand-website`, or `/contact?service=author-website` work on refresh:

- **Render**: in the static site's **Redirects/Rewrites** settings, add a **Rewrite** rule with Source Path `/*` and Destination Path `/index.html`.
- **Netlify** (and Cloudflare Pages): `public/_redirects` is copied to `dist/_redirects` and rewrites unknown paths to `/index.html` with a `200`.
- **Vercel**: `vercel.json` rewrites paths to `/index.html`; static files are served first.
- **Generic static host / nginx / Apache**: configure the server to fall back to `/index.html` for paths that are not real files. Example nginx:

  ```nginx
  location / {
    try_files $uri $uri/ /index.html;
  }
  ```

Hosting steps:

1. Connect the repository (or upload `dist/` after building) with branch `main`, build command `npm ci && npm run build`, and publish directory `dist`.
2. Confirm the host uses a Vite 8-compatible Node version.
3. Add any optional environment overrides for the production build (none are required for the current Render URL and Formspree endpoint).
4. Confirm the SPA rewrite/fallback rule is active, then verify deep-link refreshes (`/about`, `/contact`), a 404 URL, the contact form delivery by submitting a real test enquiry and confirming receipt, and the live canonical/OG URLs.
5. Re-run the build after any environment change; Vite bakes variables at build time.

No backend, database, or secrets are included; contact form delivery is handled by Formspree.

---

## Project structure

```text
vortexcreativestudio/
├─ public/
│  ├─ images/                    # Optimized WebP atmosphere photography
│  ├─ logo/                      # Optimized 320×320 copy of the approved logo
│  ├─ favicon-32.png, favicon-48.png, apple-touch-icon.png, icon-192.png, icon-512.png
│  ├─ og-image.jpg               # 1200×630 social preview
│  ├─ robots.txt                 # Sitemap URL for the Render production origin
│  ├─ sitemap.xml                # Five public routes on the Render production origin
│  ├─ site.webmanifest
│  └─ _redirects                 # SPA fallback for Netlify / Cloudflare Pages
├─ src/
│  ├─ App.tsx                    # Router, lazy routes, Suspense, page transitions
│  ├─ main.tsx                   # React entry + BrowserRouter
│  ├─ index.css                  # Tailwind v4 import, @theme tokens, fonts, base + custom utilities
│  ├─ components/
│  │  ├─ layout/                 # Navbar (mobile menu), Footer, Layout, PageHero, CtaSection
│  │  ├─ sections/
│  │  │  ├─ home/                # HeroHome, IntroSection, ServicesOverview, FeaturedWork, WhyVortex, ProcessSection
│  │  │  └─ ContactForm.tsx      # RHF + Zod form, feedback panels, fallback links
│  │  ├─ ui/                     # Button, SectionHeading, Reveal, FaqAccordion, Seo, PageShell, Logo, CheckList
│  │  └─ visuals/                # Mockups, ProjectVisual, WebsiteTypePreview, Decor (all CSS/SVG)
│  ├─ data/site.ts               # Business details, services, FAQs, PROJECTS, options, query map
│  ├─ lib/                       # contact.ts (submission + fallback), seo.ts (SITE_URL), motion.ts, utils.ts
│  └─ pages/                     # Home, WebsiteDesign, Portfolio, About, Contact, NotFound
├─ index.html                    # Metadata defaults, JSON-LD, favicons, noscript
├─ vercel.json                   # SPA rewrites for Vercel
├─ vite.config.ts                # React + Tailwind v4 plugins, `@` alias to src
├─ tsconfig*.json, .oxlintrc.json, package.json, .env.example, .gitignore, README.md
└─ Vortex Creative Studio Neon Logo.png   # Original approved logo (kept untouched)
```

### Design system

- Brand tokens are defined in `src/index.css` under `@theme`: primary purple `#7000F0`, deep violet `#3900A8`, midnight `#090711`, charcoal `#171421`, white `#FFFFFF`, soft lavender `#F5F2FA`, lavender glow `#B98AFF` (plus supporting ink/line tokens used for accessible body copy).
- Typography: Space Grotesk for primary headings, Playfair Display for editorial accents, Inter for body and interface text. Fonts are bundled through Fontsource packages, so no external font requests are needed at runtime.
- Website mockups (`Mockups.tsx`), project previews (`ProjectVisual.tsx`), site-type previews (`WebsiteTypePreview.tsx`) and decorative elements (`Decor.tsx`) are original CSS/SVG compositions using fictional demo names and content for illustration. They are not real client screenshots.

### Assets and credits

- **Logo:** the approved `Vortex Creative Studio Neon Logo.png` (1254×1254) is kept untouched in the repo root. An optimized 320×320 copy, resized from the original artwork without alteration, is served from `public/logo/vortex-creative-studio-logo.png` (about 89 KB instead of 799 KB) and is used in the navbar, footer, and JSON-LD. Favicons and app icons were generated from the same approved artwork. No replacement logo was invented.
- **Photography:** atmosphere photos in `public/images/` were sourced from [Unsplash](https://unsplash.com/license), resized and re-encoded as WebP for performance. Unsplash photos are free to use; attribution is not required but is good practice if you have photographer names to credit. Replace the files in `public/images/` (keep the same names and aspect ratios) if you prefer different imagery.
- **Icons:** Lucide React.
- **Fonts:** Space Grotesk, Playfair Display, and Inter via Fontsource (SIL Open Font License).
- **License:** see the repository's `LICENSE` (MIT).

---

## Verification

Checks run during repositioning and production rollout:

| Check | Result |
| --- | --- |
| `npm run lint` | Pass — 0 warnings, 0 errors across 40 files. |
| `npm run build` | Pass — TypeScript check and Vite production build verified during repositioning; the current source deploys with Render's `npm ci && npm run build`. |
| Headless Chrome QA | Pass — 1,471 checks at 320, 390, 768, 1024, and 1440 px covering routes, 404 handling, metadata/canonical/OG tags, responsive overflow, images, links, anchor deep links, mobile menu, keyboard controls, FAQ accordions, portfolio filters, reduced motion, service preselection, and the fallback form in blank-endpoint mode. |
| Mock-endpoint form QA | Pass — 43 checks for pending state, 2xx success payload, 422 and 500 error handling, network failure, fallback links, resets, Back retention, and honeypot blocking. |
| Live contact endpoint | `https://formspree.io/f/mpprjrvw` responds and its CORS preflight permits JSON `POST` requests from `https://vortexcreativestudio.onrender.com`. |

The repositioning QA used temporary mock servers and test-only builds. The production configuration now uses the studio's Formspree endpoint by default; no automated real enquiry was sent. Submit a real test enquiry through `/contact` and confirm receipt in the studio inbox.
