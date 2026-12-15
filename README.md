# Bilingual Astro Website Template

A starting point for bilingual (French/English) small-business websites for Canadian clients, Quebec first. Every new client site starts as a copy of this repo with its content replaced.

The sample content is a fictional Quebec plastering company, "Plâtrage Familial Tremblay". Names, numbers, testimonials, team members and certifications are all placeholders.

## What you get

- **French first, English second.** French is the default at `/`, English lives under `/en/`. Each page is written once and built in both languages. The FR/EN switcher keeps the visitor on the same page.
- **Pages:** Home, Services, Portfolio, About, Contact, a privacy policy (`/privacy`) and a 404 page, all in both languages.
- **Contact form** that emails the business through Cloudflare Email Service, with the visitor's address as Reply-To. Input is escaped and length-limited, a honeypot drops simple bots, and Cloudflare Turnstile is optional.
- **Quebec Law 25 basics:** a privacy policy naming the person in charge of personal information, no tracking cookies, and self-hosted fonts (no calls to Google).
- **SEO:** per-page title and description, Open Graph and Twitter tags, canonical URLs, `hreflang` alternates, LocalBusiness JSON-LD, and a sitemap with fr-CA/en-CA alternates.
- **Accessibility:** skip link, visible keyboard focus, AA contrast for text and buttons, labelled form fields with announced success and error messages, and reduced-motion support.

## Stack

| Area | Choice |
|---|---|
| Framework | Astro 7, `output: 'static'` with the `@astrojs/cloudflare` 15 adapter |
| Hosting | Cloudflare Workers with static assets, configured in `cloudflare.config.ts` and deployed with the `cf` CLI |
| Rendering | Every page is prerendered to HTML. Only `/api/contact` and the 404 page run on the Worker. |
| Styling | Tailwind CSS 4 (`@tailwindcss/vite`), with the forms and typography plugins. Theme tokens live in `src/styles/globals.css` (there is no `tailwind.config`). |
| Fonts | Inter and Montserrat, self-hosted from Fontsource |
| Email | Cloudflare Email Service (`send_email` binding named `EMAIL`), no API key |
| Language | TypeScript (`astro/tsconfigs/strict`) |

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Dev server at `localhost:4321`, running in workerd with the Worker's bindings |
| `npm run build` | Production build into `.cloudflare/output/` |
| `npm run check` | Type check, including missing translation keys |
| `npm run preview` | Build, then serve the built Worker locally (`npx astro preview stop` stops it) |
| `npm run deploy` | Build, then `cf deploy --prebuilt`. Sign in once first with `npx cf auth login`. |
| `npm run cf-typegen` | Regenerate binding types into `.cloudflare/types` (build and dev also do this) |

## Setting up a new client site

1. **Copy the repo** and run `npm install`.
2. **Set the domain.** Change `site` in `astro.config.mjs` (used for canonical URLs, `hreflang` and the sitemap), `url` in `src/config.js`, and the Worker `name` in `cloudflare.config.ts`.
3. **Replace the content** in `src/config.js`: company name, contact details, hours, service areas, hero, services, portfolio, testimonials, about, team, process, certifications and SEO keywords. Set `reviews` only if the client has real reviews (it feeds the rating badge and the JSON-LD rating), and replace the sample `stats`.
4. **Fill in the privacy policy.** In `siteConfig.privacy`, set the person in charge of personal information (under Law 25 this is the highest-ranking person in the business unless they delegate it in writing), the retention period and the update date. Read the `privacy.*` text in the locale files with the client. Change it if they collect more than the contact form, use other service providers, or add analytics (which also needs a consent banner before it loads).
5. **Edit the interface text** in `src/i18n/locales/fr.ts` and `en.ts` (nav labels, headings, page meta descriptions, form messages, email labels).
6. **Brand it.** Change the colours in the `@theme` block at the top of `src/styles/globals.css`. Keep primary 600 and darker at 4.5:1 contrast or more on white, because they are used for text and button backgrounds. Swap the fonts by installing other `@fontsource-variable/*` packages and updating `src/layouts/Layout.astro` and the `--font-*` tokens in `@theme`.
7. **Add real images:** `public/og-image.png` (1200x630), `public/logo.png`, `public/favicon.svg`, plus portfolio and team photos.
8. **Set up email** (next section), then `npm run deploy`.

The footer credits Jeffrey Z. as the developer. Edit or remove that in `src/components/Footer.astro`.

## Email

The contact form sends through [Cloudflare Email Service](https://developers.cloudflare.com/email-service/) using the `EMAIL` binding in `cloudflare.config.ts`.

1. In the Cloudflare dashboard, onboard the sending domain under **Email > Email Sending**. Cloudflare adds the SPF and DKIM records. This template uses the subdomain `astro-template.jeffzalischi.com`. Use the client's domain for a client site.
2. Make the business inbox a verified destination address (Email > Email Routing > Destination addresses), or route it to the real inbox with Email Routing. On the Workers Free plan, mail can only go to verified addresses.
3. Put the same addresses in `src/config.js` (`email.from.email`, `email.to.business`) and in the `EMAIL` binding's allowlists in `cloudflare.config.ts`. The allowlists mean the Worker can only ever send from that address to those inboxes.

The business email is written in the default language (French) and says which language the visitor wrote in. Visitors don't get a confirmation email, so the form can't be used to send mail to strangers.

## Environment variables

Nothing is required to build. Both Turnstile keys are optional: set both or neither.

| Variable | Where it goes | Purpose |
|---|---|---|
| `PUBLIC_TURNSTILE_SITE_KEY` | `.env` (copy `.env.example`), read at build time | Shows the Turnstile widget on the contact form. |
| `TURNSTILE_SECRET_KEY` | A Worker secret. Locally, `.dev.vars` (copy `.dev.vars.example`). In production, the Cloudflare dashboard (Worker > Settings > Variables and Secrets), or `cf deploy --prebuilt --secrets-file .secrets`. | Enforces Turnstile on `/api/contact`. |

For rate limiting, add a Cloudflare WAF rate-limiting rule on `POST /api/contact`, for example 5 requests per minute per IP.

## Translations

- Every visible string goes through `t('key')`. Keys live in `src/i18n/locales/fr.ts`, which is the source of truth. `en.ts` is typed against it, so `npx astro check` fails when an English string is missing.
- Values can contain `{placeholders}`, filled with `t('key', { name: value })`.
- Content that belongs to the business (services, projects, team and so on) lives in `src/config.js` as `{ fr, en }` pairs.
- Components read the language from the URL with `getLangFromUrl(Astro.url)`. Pages receive it as the `lang` prop.

## Adding a page

1. Create it once in `src/pages/[...lang]/`, starting from an existing page. `export const getStaticPaths = getLangStaticPaths;` builds it at `/page` (French) and `/en/page` (English) and passes `lang` as a prop.
2. Add its strings to `fr.ts`, then `en.ts`.
3. Add it to `navItems` in `src/components/Navigation.astro` if it belongs in the menu.

Pages are prerendered. A route that must run on each request, like an API endpoint, needs `export const prerender = false`.

## Project structure

```
src/
├── components/        Navigation, Footer, ContactForm and the home page sections
├── layouts/
│   └── Layout.astro   <head>, SEO tags, JSON-LD, fonts, skip link
├── pages/
│   ├── [...lang]/     Each page written once, built at / (FR) and /en/ (EN)
│   ├── 404.astro      Runs on the Worker so it can answer in the visitor's language
│   └── api/
│       └── contact.ts Contact form handler (runs on the Worker)
├── i18n/
│   ├── locales/       fr.ts (source of keys) and en.ts
│   ├── index.ts       Languages, useTranslations / t()
│   └── utils.ts       Localized paths, hreflang links, getLangStaticPaths
├── styles/
│   └── globals.css    Tailwind layers and component classes
└── config.js          Business content and settings (start here)
astro.config.mjs       Site URL, i18n, sitemap, Cloudflare adapter
cloudflare.config.ts   Worker name, compatibility date, EMAIL binding
```

## Troubleshooting

- **Email not sending:** check that the sending domain is onboarded, the recipient is a verified destination address, and both match the `EMAIL` allowlists in `cloudflare.config.ts`. Worker logs show the error code, for example `E_RECIPIENT_NOT_ALLOWED`.
- **`astro check` fails after adding a string:** the key is in `fr.ts` but missing from `en.ts`.
- **Testing the form end to end:** `npm run dev` and `npm run preview` both run the Worker locally. Emails aren't sent; the log shows where the local copy of each message was saved.
- **Checking a deploy without publishing:** `npx cf deploy --prebuilt --dry-run` lists the bindings the Worker will get.
