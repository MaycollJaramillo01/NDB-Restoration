// One-off, reproducible image preparation. Run: node scripts/prepare-images.mjs
// Reads the originals extracted from ndbrestoration.com plus the credited open-licence
// pictures in assets-found/, crops them and writes masters to src/assets/images/.
// Astro then generates responsive AVIF/WebP at build time from these masters.
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const SRC = '../NDB_website/imagenes';
const FOUND = 'assets-found';
const OUT = 'src/assets/images';
const PUB = 'public';
mkdirSync(OUT, { recursive: true });

const jpg = (s) => s.jpeg({ quality: 90, mozjpeg: true });

const jobs = [
  // Logo: full lockup, and the mark alone (buildings + shield, without the wordmark).
  ['logo-full.png', sharp(`${SRC}/NBD-CWnaXQjf_f5e7529c0dff.png`).trim().resize({ width: 900 }).png()],
  ['logo-mark.png', sharp(`${SRC}/NBD-CWnaXQjf_f5e7529c0dff.png`).extract({ left: 0, top: 0, width: 2555, height: 4620 }).trim().resize({ height: 360 }).png()],
  // Original-site images (AI-generated illustrations, see docs/content-inventory.md).
  // Water: crop off the bottom band that carries the generator watermark.
  ['water-extraction.jpg', jpg(sharp(`${SRC}/water-damage-zEY2rVd8_733393beb614.jpg`).extract({ left: 0, top: 0, width: 704, height: 1320 }))],
  ['fire-inspection.jpg', jpg(sharp(`${SRC}/fire-damage-BuTW6iTy_781c0d93ffa6.png`))],
  // Mold: keep the wall and the gloved hand, crop away the garbled logo on the suits.
  ['mold-wall.jpg', jpg(sharp(`${SRC}/mold-damage-yHW2qVQd_21648f40e462.png`).extract({ left: 930, top: 0, width: 606, height: 1024 }))],
  // Mold, full width for the service masthead band: the top strip stops above the garbled logo.
  ['mold-wide.jpg', jpg(sharp(`${SRC}/mold-damage-yHW2qVQd_21648f40e462.png`).extract({ left: 0, top: 0, width: 1536, height: 440 }))],
  ['storm-structure.jpg', jpg(sharp(`${SRC}/storm-damage-Ulb64jGL_29d8ef490c4b.png`))],
  ['kitchen-finished.jpg', jpg(sharp(`${SRC}/demo_1-df83njNK_005dd484423e.png`).flatten({ background: '#ffffff' }))],
  // Open-licence pictures of Atlanta (credited in the footer).
  ['atlanta-flood-2009.jpg', jpg(sharp(`${FOUND}/atlanta-flood-2009-usgs.jpg`))],
  ['atlanta-flood-pumping-2009.jpg', jpg(sharp(`${FOUND}/fema-pumping-atlanta-2009.jpg`))],
  ['atlanta-skyline.jpg', jpg(sharp(`${FOUND}/atlanta-skyline-buckhead.jpg`))],
  // 1895 USGS Atlanta sheet, cropped to the city, Buckhead, Decatur and Stone Mountain.
  ['atlanta-map-1895.jpg', jpg(sharp(`${FOUND}/usgs-atlanta-1895.jpg`).extract({ left: 90, top: 560, width: 1290, height: 1000 }))],
];

for (const [name, pipeline] of jobs) {
  const info = await pipeline.toFile(`${OUT}/${name}`);
  console.log(name, `${info.width}x${info.height}`, `${Math.round(info.size / 1024)} KB`);
}

// Favicons from the mark, on white so the navy outline reads on dark browser chrome.
const mark = `${OUT}/logo-mark.png`;
const icon = async (size, pad) =>
  sharp({ create: { width: size, height: size, channels: 4, background: '#ffffff' } })
    .composite([{ input: await sharp(mark).resize({ height: size - pad * 2, width: size - pad * 2, fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } }).toBuffer(), gravity: 'center' }])
    .png();
await (await icon(48, 3)).toFile(`${PUB}/favicon-48.png`);
await (await icon(180, 18)).toFile(`${PUB}/apple-touch-icon.png`);
await (await icon(512, 48)).toFile(`${PUB}/icon-512.png`);

// Default social preview: logo on warm white beside the Atlanta skyline.
const logoTile = await sharp(`${OUT}/logo-full.png`).resize({ height: 500 }).toBuffer();
const sky = await sharp(`${FOUND}/atlanta-skyline-buckhead.jpg`).resize(760, 630, { fit: 'cover', position: 'centre' }).toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#FAFAF8' } })
  .composite([{ input: logoTile, left: Math.round((440 - 240) / 2), top: 65 }, { input: sky, left: 440, top: 0 }])
  .jpeg({ quality: 85 })
  .toFile(`${PUB}/og-default.jpg`);
console.log('favicons + og-default.jpg written');
