// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwind from "@tailwindcss/vite";
import { astroI18nConfig, sitemapI18nConfig, sitemapFilter } from "@factory/common";

import { site, builtLocales } from "./src/site.config.ts";

export default defineConfig({
  // Both derived from src/site.config.ts so the locale list exists once.
  site: site.siteUrl,
  // "/" on a custom domain; "/<repo>/" on GitHub Pages. Set by the preview workflow (none yet).
  base: process.env.SITE_BASE ?? "/",
  i18n: astroI18nConfig(site),

  // Barlow is the face of Arianna's flyer ("FISIOTERAPISTA OMPT"). OFL, so
  // self-hosting is licensed. Display face ONLY (CONVENTIONS: one webfont):
  // headings use it, body text stays on the system stack.
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Barlow",
      cssVariable: "--font-barlow",
      weights: [600, 700],
      subsets: ["latin"],
      fallbacks: ["system-ui", "sans-serif"],
    },
  ],

  integrations:
    // A demo build (`--demo`) is noindex everywhere; a sitemap listing its URLs
    // would contradict that. Same switch as amarti and annina.
    process.env.PUBLIC_DEMO === "1"
      ? []
      : [
          sitemap({
            i18n: sitemapI18nConfig(site, { locales: [...builtLocales] }),
            // `sitemapFilter` sees URLs, not frontmatter, so a `noindex` page still
            // slips in (ROADMAP Phase 5). A thank-you page has nothing to rank for;
            // excluding it by hand is harmless on sites that have none.
            filter: (page) => sitemapFilter(site, [...builtLocales])(page) && !page.includes("/grazie/"),
          }),
        ],

  vite: {
    plugins: [tailwind()],
    // Mandatory: Vite externalises workspace deps by default, which breaks
    // `.astro` files imported from node_modules. See plan/CONVENTIONS.md.
    ssr: { noExternal: ["@factory/design-system", "@factory/common"] },
  },
});
