// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://bilingual-astro-site.pages.dev',
  
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en'],
    routing: {
      prefixDefaultLocale: false
    }
  },
  
  vite: {
    plugins: [tailwindcss()],
    build: {
      // Astro 7 targets esnext by default, which strips vendor prefixes. Match
      // Tailwind 4's own browser support instead (Safari 16.4+, Chrome/Edge 111+, Firefox 128+).
      cssTarget: ['safari16.4', 'chrome111', 'edge111', 'firefox128'],
    },
  },

  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'fr',
        locales: {
          fr: 'fr-CA',
          en: 'en-CA',
        },
      },
    }),
  ],
  
  // Keep Astro 6's HTML whitespace handling. Astro 7's default ('jsx') drops the
  // space between text and an inline element on the next line, e.g. before the
  // privacy link in the contact form's consent label.
  compressHTML: true,

  // The site doesn't use Astro sessions, so don't provision a SESSION KV namespace.
  session: false,

  adapter: cloudflare({
    imageService: "cloudflare",
  }),

  // Pages are prerendered to static HTML at build time. Only routes that opt
  // out with `export const prerender = false` (the contact API and the 404 page)
  // run on the Worker.
  output: 'static'
});