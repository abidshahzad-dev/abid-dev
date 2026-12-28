import assert from 'node:assert/strict';
import { test } from 'node:test';
import sitemap from '../src/app/sitemap';
import { projects } from '../src/lib/data/projects';

test('project slugs use plain letters, digits and hyphens, so their pages open', () => {
  for (const { slug } of projects) assert.match(slug, /^[a-z0-9]+(-[a-z0-9]+)*$/);
});

test('sitemap addresses are https with no double slashes', () => {
  for (const { url } of sitemap()) assert.match(url, /^https:\/\/[^/]+(\/[^/]+)*$/);
});
