import { defineSiteConfig } from "@factory/common";

// "" on a real domain, "/<repo>" on the GitHub Pages preview (astro.config.mjs reads the same variable).
const base = (globalThis.process?.env?.SITE_BASE ?? "/").replace(/\/$/, "");

/** Who, what, where: the one wording for meta description and JSON-LD, per language. */
export const descriptions = {
  it: "Fisioterapista OMPT a Verona, specializzata nella riabilitazione dei disordini muscolo-scheletrici: mal di schiena, dolori cervicali, recupero dopo un infortunio.",
  en: "OMPT physiotherapist in Verona, specialised in the rehabilitation of musculoskeletal disorders: back pain, neck pain, recovery after an injury.",
} as const;

/**
 * PLACEHOLDER DOMAIN — must be replaced before launch.
 *
 * `siteUrl` is the root of every canonical, hreflang, OG `url` and JSON-LD
 * `@id` this site emits. `.example` can never resolve, so a value that
 * survives to production fails loudly instead of quietly doing the wrong thing.
 * See plan/BRIEF.md.
 */
export const site = defineSiteConfig({
  name: "Arianna Tomelleri",
  // SITE_ORIGIN is set by the Pages workflow (https://fora00.github.io), so the
  // preview's canonical/og:image point at the preview itself.
  siteUrl: globalThis.process?.env?.SITE_ORIGIN || "https://arianna.example",
  description: descriptions.it,

  locales: {
    default: "it",
    supported: ["it", "en"],
  },

  organization: {
    name: "Arianna Tomelleri",
  },

  // Link-preview card, composed by src/pages/og/studio.jpeg.ts. The base path
  // (GitHub Pages preview) is part of the URL: `<Seo>` adds the origin only.
  defaultImage: {
    src: `${base}/og/studio.jpeg`,
    alt: "Arianna Tomelleri, fisioterapista OMPT a Verona: il disegno del volantino e lo studio.",
    width: 1200,
    height: 630,
  },

  links: [],
});

/** Every public page exists in both languages (it unprefixed, en under /en/). */
export const builtLocales = ["it", "en"] as const;

/**
 * The practice, from Arianna's flyer (2026-12). Public data she prints herself.
 *
 * `email` is a PLACEHOLDER: the flyer only lists her PEC
 * (arianna.tomelleri@pec.fnofi.it), which cannot take ordinary mail from
 * patients. Booking is by email for now (plan/DECISIONS.md), so a real
 * address is the first thing to ask her (plan/BRIEF.md).
 */
export const practice = {
  email: "arianna@arianna.example",
  phone: "+39 331 462 9910",
  phoneDisplay: "331 462 9910",
  vat: "0478960238",
  address: {
    streetAddress: "Via Murari Brà 38",
    postalCode: "37136",
    addressLocality: "Verona",
    addressRegion: "VR",
    addressCountry: "IT",
  },
} as const;

/** Google Maps search for the practice's address (no API key, no embed: zero JS, no cookies). */
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${practice.address.streetAddress}, ${practice.address.postalCode} ${practice.address.addressLocality}`,
)}`;

/** `mailto:` with a prefilled subject in the page's language. */
export const bookingMailto = (subject: string) =>
  `mailto:${practice.email}?subject=${encodeURIComponent(subject)}`;
