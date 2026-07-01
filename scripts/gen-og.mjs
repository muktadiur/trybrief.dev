// Generates public/og.png — the 1200×630 social-share card.
// Run: node scripts/gen-og.mjs   (uses sharp, already present via Astro)
import sharp from "sharp";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const mark = readFileSync(root + "public/brief-mark.png").toString("base64");

const svg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <defs>
    <radialGradient id="glow" cx="50%" cy="2%" r="62%">
      <stop offset="0%" stop-color="#ec8b4b" stop-opacity="0.24"/>
      <stop offset="60%" stop-color="#ec8b4b" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <rect width="1200" height="630" fill="#0a0c10"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <rect x="0" y="0" width="1200" height="6" fill="#ec8b4b"/>

  <image href="data:image/png;base64,${mark}" xlink:href="data:image/png;base64,${mark}"
         x="545" y="150" width="110" height="110"/>

  <text x="600" y="352" text-anchor="middle"
        font-family="Helvetica, Arial, sans-serif" font-size="76" font-weight="700"
        letter-spacing="-2" fill="#f1f3f6">Brief</text>

  <text x="600" y="410" text-anchor="middle"
        font-family="Helvetica, Arial, sans-serif" font-size="31" font-weight="400"
        fill="#98a2b0">A minimalist, local-first daily work log for humans.</text>

  <circle cx="536" cy="502" r="5" fill="#ec8b4b"/>
  <text x="552" y="509" text-anchor="start"
        font-family="Helvetica, Arial, sans-serif" font-size="26" font-weight="500"
        letter-spacing="0.3" fill="#ec8b4b">trybrief.dev</text>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile(root + "public/og.png");
console.log("wrote public/og.png (1200×630)");
