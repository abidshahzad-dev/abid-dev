/**
 * Makes the offline copy: lists every page and build file, makes small copies of the project screenshots, and writes
 * public/sw.js, the service worker that lets the whole site open without internet after a first visit.
 *
 * next.config.ts calls this during `next build`, once the scripts and styles are built. It cannot wait for the build to
 * finish: Vercel copies `public` and takes the finished pages before then.
 */
import { createHash } from 'node:crypto';
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const IMAGE_WIDTH = 800;
const OFFLINE_IMAGES = 'public/offline';

const listFiles = async (folder) =>
  (await readdir(folder, { recursive: true, withFileTypes: true }))
    .filter((item) => item.isFile())
    .map((item) => path.relative(folder, path.join(item.parentPath, item.name)).replaceAll('\\', '/'));

/** `pages` are the paths to save, such as `/about`. `distDir` is the build folder, normally `.next`. */
export async function buildOffline(pages, distDir) {
  // Build files: scripts, styles and fonts.
  const files = (await listFiles(`${distDir}/static`)).filter((file) => /\.(js|css|woff2)$/.test(file)).sort().map((file) => `/_next/static/${file}`);
  if (!files.length) throw new Error('No build files found for the offline copy');
  files.push('/favicon.ico');

  // Small copies of the screenshots: the originals are over 11 MB together.
  await mkdir(OFFLINE_IMAGES, { recursive: true });
  const images = {};
  const hash = createHash('sha256');
  for (const name of (await readdir('public/projects')).filter((file) => /\.(png|jpe?g|webp)$/i.test(file)).sort()) {
    const small = await sharp(`public/projects/${name}`).resize({ width: IMAGE_WIDTH, withoutEnlargement: true }).webp({ quality: 70 }).toBuffer();
    await writeFile(`${OFFLINE_IMAGES}/${name}.webp`, small);
    hash.update(small);
    images[`/projects/${name}`] = `/offline/${name}.webp`;
  }

  const worker = await readFile('scripts/service-worker.js', 'utf8');
  hash.update(worker).update(files.join()).update(pages.join());
  // The text of the pages comes from here, so any change makes a new version.
  for (const file of (await listFiles('src')).sort()) hash.update(await readFile(`src/${file}`));

  const constants = { VERSION: hash.digest('hex').slice(0, 12), PAGES: pages, FILES: files, IMAGES: images };
  const header = Object.entries(constants).map(([name, value]) => `const ${name} = ${JSON.stringify(value)};`);
  await writeFile('public/sw.js', `${header.join('\n')}\n\n${worker}`);
  console.log(`Offline copy ${constants.VERSION}: ${pages.length} pages, ${files.length} files, ${Object.keys(images).length} images`);
}
