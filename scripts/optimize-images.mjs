/**
 * One-time (re-runnable) image optimizer.
 *
 * Resizes and re-compresses PNGs in place, keeping the SAME filenames/paths so
 * no code references change. Safe to re-run: already-small files are skipped.
 *
 *   node scripts/optimize-images.mjs
 *
 * - Tech logos  -> max 128px (shown at ~22-30px; 128 covers retina)
 * - Card images -> max 720px wide (shown in ~360px 16:10 cards)
 * - Favicons / touch icons -> left untouched (size-specific)
 */
import sharp from 'sharp';
import { readdir, stat, writeFile } from 'node:fs/promises';
import { join, basename } from 'node:path';

const IMG_DIR = 'public/assets/certificate/image';
const LOGO_DIR = join(IMG_DIR, 'logo');

// Files whose dimensions matter to the browser/OS — never touch.
const SKIP = new Set([
  'favicon-16x16.png',
  'favicon-32x32.png',
  'android-chrome-192x192.png',
  'android-chrome-512x512.png',
  'apple-touch-icon.png',
]);

async function optimize(file, maxDim) {
  const before = (await stat(file)).size;
  const img = sharp(file);
  const meta = await img.metadata();
  const longest = Math.max(meta.width || 0, meta.height || 0);

  const buf = await img
    .resize({
      width: meta.width > meta.height ? maxDim : null,
      height: meta.height >= meta.width ? maxDim : null,
      fit: 'inside',
      withoutEnlargement: true,
    })
    .png({ compressionLevel: 9, quality: 82, effort: 10 })
    .toBuffer();

  // Only write if we actually saved bytes. Write the buffer verbatim so the
  // encoder settings above are preserved (re-piping through sharp would
  // re-compress with defaults and inflate the file).
  if (buf.length < before) {
    await writeFile(file, buf);
    const pct = Math.round((1 - buf.length / before) * 100);
    console.log(
      `  ${basename(file).padEnd(24)} ${kb(before)} -> ${kb(buf.length)}  (-${pct}%${longest > maxDim ? `, ${longest}->${maxDim}px` : ''})`
    );
    return before - buf.length;
  }
  return 0;
}

const kb = (n) => `${(n / 1024).toFixed(1)}KB`;

async function run(dir, maxDim, label) {
  console.log(`\n${label} (max ${maxDim}px):`);
  const entries = await readdir(dir);
  let saved = 0;
  for (const name of entries) {
    if (!name.toLowerCase().endsWith('.png')) continue;
    if (SKIP.has(name)) continue;
    const file = join(dir, name);
    if ((await stat(file)).isDirectory()) continue;
    try {
      saved += await optimize(file, maxDim);
    } catch (e) {
      console.warn(`  ! ${name}: ${e.message}`);
    }
  }
  return saved;
}

const logoSaved = await run(LOGO_DIR, 128, 'Logos');
const imgSaved = await run(IMG_DIR, 720, 'Card images');
console.log(`\nTotal saved: ${kb(logoSaved + imgSaved)}`);
