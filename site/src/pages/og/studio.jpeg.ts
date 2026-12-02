import type { APIRoute } from "astro";
import path from "node:path";
import sharp from "sharp";
import { OG_WIDTH, OG_HEIGHT, ogResponse } from "@factory/common/og";

/**
 * The link-preview card (1200x630) shared by every page: the flyer's cream
 * paper, its line drawing in slate on the left, the studio photo on the right.
 * No text on purpose: fonts inside a raster depend on the build machine, and
 * WhatsApp/Telegram print the page title next to the card anyway.
 *
 * Both sources are cut from the flyer screenshot (plan/DECISIONS.md); re-run
 * on the originals when they arrive. Paths from `process.cwd()`, not
 * `import.meta.url` (which points into the bundle at build time) — same as angelo.
 */
const assets = path.join(process.cwd(), "src/assets/images");
const CREAM = { r: 247, g: 244, b: 238, alpha: 1 };
const SLATE = { r: 61, g: 85, b: 102, alpha: 1 };

export const GET: APIRoute = async () => {
  const photo = await sharp(path.join(assets, "studio-dal-volantino.png"))
    .resize({ height: OG_HEIGHT - 80, width: 440, fit: "cover" })
    .toBuffer();

  // The drawing is an alpha mask: keep its alpha, paint it slate.
  const mask = await sharp(path.join(assets, "disegno-dal-volantino.png")).resize({ height: OG_HEIGHT - 60 }).toBuffer();
  const { width: dw = 0, height: dh = 0 } = await sharp(mask).metadata();
  const drawing = await sharp({ create: { width: dw, height: dh, channels: 4, background: SLATE } })
    .composite([{ input: mask, blend: "dest-in" }])
    .png()
    .toBuffer();

  const card = await sharp({ create: { width: OG_WIDTH, height: OG_HEIGHT, channels: 4, background: CREAM } })
    .composite([
      { input: drawing, left: 170, top: 30 },
      { input: photo, left: OG_WIDTH - 440 - 80, top: 40 },
    ])
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer();

  return ogResponse(card);
};
