/**
 * Writes the favicons into public/ from an "AT" monogram (Arianna has no logo
 * yet — replace with her mark when one exists):
 *   favicon.ico          — 16/32/48 px PNG entries
 *   apple-touch-icon.png — 180 px, opaque (iOS paints transparency black)
 *
 * Slate square, cream letters: the flyer's two colours. The letters are SVG
 * text rendered by sharp with a system sans-serif, so run it on the Mac and
 * commit the output (CI never runs it):  pnpm --filter arianna favicon
 * The ICO container comes from @factory/common/og (`buildIco`).
 */
import { mkdirSync, writeFileSync } from "node:fs";
import sharp from "sharp";
import { buildIco } from "@factory/common/og";

const SLATE = "#3d5566";
const CREAM = "#f7f4ee";

/** `radius` 0 for the iOS icon: iOS rounds the corners itself. */
const svg = (size, radius) => Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100">
  <rect width="100" height="100" rx="${radius}" fill="${SLATE}"/>
  <text x="50" y="50" dy="0.35em" text-anchor="middle" fill="${CREAM}"
        font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-weight="700"
        font-size="${size <= 16 ? 54 : 46}" letter-spacing="${size <= 16 ? -3 : 1}">AT</text>
</svg>`);

const png = (size, radius = 18) => sharp(svg(size, radius)).png({ compressionLevel: 9 }).toBuffer();

mkdirSync("public", { recursive: true });
const images = await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await png(size) })));
writeFileSync("public/favicon.ico", buildIco(images));
writeFileSync("public/apple-touch-icon.png", await png(180, 0));
console.log("public/favicon.ico (16/32/48), apple-touch-icon.png (180)");
