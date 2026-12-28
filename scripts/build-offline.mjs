/**
 * Runs after `next build`. Lists every page and build file, makes small copies of the project screenshots, and writes
 * public/sw.js, the service worker that lets the whole site open without internet after a first visit.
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

// Pages, from Next.js's own list of what it prerendered.
const { routes } = JSON.parse(await readFile('.next/prerender-manifest.json', 'utf8'));
const pages = Object.keys(routes).filter((route) => !route.startsWith('/_') && !/\.\w+$/.test(route));

// Build files, except the AI model's code (about 27 MB): that is saved only when a visitor turns AI answers on.
const files = [];
for (const file of await listFiles('.next/static')) {
  if (!/\.(js|css|woff2)$/.test(file)) continue;
  if (file.endsWith('.js') && /onnxruntime|transformers-cache/.test(await readFile(`.next/static/${file}`, 'utf8'))) continue;
  files.push(`/_next/static/${file}`);
}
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
hash.update(worker).update(files.join());
for (const page of pages) hash.update(await readFile(`.next/server/app/${page === '/' ? 'index' : page.slice(1)}.html`));

const constants = { VERSION: hash.digest('hex').slice(0, 12), PAGES: pages, FILES: files, IMAGES: images };
const header = Object.entries(constants).map(([name, value]) => `const ${name} = ${JSON.stringify(value)};`);
await writeFile('public/sw.js', `${header.join('\n')}\n\n${worker}`);
console.log(`Offline copy ${constants.VERSION}: ${pages.length} pages, ${files.length} files, ${Object.keys(images).length} images`);
