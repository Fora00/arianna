# Arianna Tomelleri — Fisioterapista OMPT, Verona

Static site: **Astro 7 + Tailwind CSS 4**, zero client JS, Italian + English,
built from the website factory: shared SEO, i18n and JSON-LD come from
`@factory/common`, tokens from `@factory/design-system` (both in `vendor/`,
written by `pnpm sync arianna` in the factory — never edit them here).

## Commands (pnpm only)

| Command | Action |
| --- | --- |
| `pnpm install` | Install dependencies |
| `pnpm dev` | Dev server |
| `pnpm check` | Type-check (`astro check` + the vendored packages) |
| `pnpm build` | Production build to `site/dist/` |
| `pnpm budget` | First-visit weight of each page against 100 KB, after a build |
| `pnpm a11y` | WCAG AA gate (pa11y) over every built page, light and dark |
| `pnpm golive` | What is still missing before the site can go live |
| `pnpm vendor:check` | Fails if `vendor/` was edited by hand |

## Structure

- `site/src/site.config.ts` — name, domain, locales, and `practice` (address, phone, email): the single source for `<Seo>`, JSON-LD (`Physiotherapy`), footer and contacts
- `site/src/i18n/{it,en}.json` — all copy
- `site/src/pages/` — `/`, `/chi-sono/`; `pages/en/*` render the same files in English
- `site/src/styles/global.css` — palette (from the flyer) and the Barlow display face
