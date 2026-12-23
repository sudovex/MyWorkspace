/**
 * Makes web-sized copies of the gallery photos.
 *
 * GitHub Pages has no image server, so without this every tile in the gallery
 * would download the full photo. For each image in `public/gallery/` this
 * writes a small WebP for the wall and a full-size one for the lightbox into
 * `public/gallery/web/` (not committed). It runs by itself before `npm run
 * dev` and `npm run build`, and skips photos it has already done.
 */
import { mkdir, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SOURCE = path.resolve('public/gallery');
const TARGET = path.join(SOURCE, 'web');
const SIZES = [
  { suffix: 'tile', width: 560, quality: 70 },
  { suffix: 'full', width: 1200, quality: 80 },
];

const modified = async (file) => (await stat(file).catch(() => null))?.mtimeMs ?? -1;

await mkdir(TARGET, { recursive: true });
const photos = (await readdir(SOURCE)).filter((name) =>
  /\.(jpe?g|png|webp)$/i.test(name),
);
let made = 0;
for (const name of photos) {
  const source = path.join(SOURCE, name);
  for (const { suffix, width, quality } of SIZES) {
    const target = path.join(TARGET, `${path.parse(name).name}-${suffix}.webp`);
    if ((await modified(target)) >= (await modified(source))) continue;
    await sharp(source)
      .rotate() // honour the phone's orientation flag before it is stripped
      .resize({ width, withoutEnlargement: true })
      .webp({ quality })
      .toFile(target);
    made += 1;
  }
}
console.log(`photos: ${photos.length} in the gallery, ${made} files written`);
