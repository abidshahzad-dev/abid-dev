import path from 'node:path';
import type { NextConfig } from 'next';
import sitemap from './src/app/sitemap';

const nextConfig: NextConfig = {
  compiler: {
    runAfterProductionCompile: async ({ projectDir, distDir }) => {
      const { buildOffline } = await import('./scripts/build-offline.mjs');
      const pages = sitemap().map(({ url }) => new URL(url).pathname);
      await buildOffline(pages, path.resolve(projectDir, distDir));
    },
  },
};

export default nextConfig;
