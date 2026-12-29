import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { test } from 'node:test';
import sitemap from '../src/app/sitemap';
import { projects } from '../src/lib/data/projects';

test('project slugs use plain letters, digits and hyphens, so their pages open', () => {
  for (const { slug } of projects) assert.match(slug, /^[a-z0-9]+(-[a-z0-9]+)*$/);
});

test('sitemap addresses are https with no double slashes', () => {
  for (const { url } of sitemap()) assert.match(url, /^https:\/\/[^/]+(\/[^/]+)*$/);
});

test('every page is in the sitemap, which is also the list of pages saved for offline use', () => {
  const paths = sitemap().map(({ url }) => new URL(url).pathname);
  const pages = readdirSync('src/app', { recursive: true, encoding: 'utf8' })
    .map((file) => `/${file.replaceAll('\\', '/')}`)
    .filter((file) => file.endsWith('/page.tsx') && !file.includes('['))
    .map((file) => file.slice(0, -'/page.tsx'.length) || '/');
  assert.ok(pages.length > 3);
  for (const page of [...pages, ...projects.map(({ slug }) => `/projects/${slug}`)]) assert.ok(paths.includes(page), page);
});
