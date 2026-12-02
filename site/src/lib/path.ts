/**
 * Internal links must respect Astro's `base`: on a GitHub project page the site
 * lives at `/<repo>/`, and a hard-coded `/prenota/` would 404. Use this for
 * every root-relative href. Never for absolute URLs or `#fragment`-only links.
 */
const base = import.meta.env.BASE_URL.replace(/\/$/, "");
export const url = (path: string) => `${base}${path}`;

/**
 * True for a temporary preview (GitHub page shown to the client). Such a build
 * must not be indexed: it has a placeholder `siteUrl`. Set by
 * `pnpm build:site --<site> --demo`.
 */
export const isDemo = import.meta.env.PUBLIC_DEMO === "1";

/**
 * True wherever review marks (`PreviewNote`) show: `astro dev` and preview
 * builds. Use it for content that exists only to be reviewed (a "P.IVA da
 * confermare" line), never for real content.
 */
export const isPreview = import.meta.env.DEV || isDemo;
