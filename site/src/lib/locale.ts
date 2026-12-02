/**
 * Copied from amarti (2026-12-02): second site with this need — promotion
 * candidate for `common/i18n` (plan/DECISIONS.md).
 *
 * Which language a page is in, and links that stay in it. Italian is the
 * default and unprefixed (`/chi-sono/`), English lives under `/en/`
 * (CONVENTIONS → i18n). One page component renders both: `pages/x.astro` and
 * `pages/en/x.astro` import the same view, and everything inside reads the
 * language from the URL through `useLocale(Astro)`, so no prop is threaded.
 *
 * The base path (e.g. `/<repo>/` on GitHub Pages) is stripped by the factory's
 * `stripLocale()` itself (it reads `import.meta.env.BASE_URL`).
 */
import { url } from "./path.ts";
import { i18n } from "../i18n/dictionaries.ts";

export type Lang = "it" | "en";

/** The page's language and its path shared across languages (`/chi-sono/`). */
export function pageLocale(pathname: string): { lang: Lang; path: string } {
  const { locale, path } = i18n.stripLocale(pathname);
  return { lang: locale as Lang, path };
}

/** A root-relative link in a language, through `url()` so the base path survives. */
export const localUrl = (path: string, lang: Lang): string => url(i18n.localizePath(path, lang));

/** Everything a page or component needs: `lang`, `t()`, `href()` and the BCP 47 tag for Intl. */
export function useLocale(astro: { url: URL }) {
  const { lang, path } = pageLocale(astro.url.pathname);
  return {
    lang,
    path,
    t: i18n.useTranslations(lang),
    href: (p: string) => localUrl(p, lang),
    /** The localized path WITHOUT the base, for JSON-LD / canonical helpers that add `siteUrl` themselves. */
    lpath: (p: string) => i18n.localizePath(p, lang),
    intl: lang === "en" ? "en-GB" : "it-IT",
  };
}
