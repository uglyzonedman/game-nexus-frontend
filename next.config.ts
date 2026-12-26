import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Локальный домен для разработки (прописан в hosts → 127.0.0.1)
  allowedDevOrigins: ['gamenexus.test', '*.gamenexus.test'],
  /* config options here */
  images: {
    qualities: [75, 90, 100],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'shared.akamai.steamstatic.com',
      },
      {
        protocol: 'https',
        hostname: 'images.igdb.com',
        pathname: '/igdb/image/upload/**',
      },
    ],
  },
  experimental: {
    agentFeedback: true,
  },
  // В Docker на Windows события изменения файлов не доходят до контейнера — опрашиваем файлы
  ...(process.env.WATCH_POLL_INTERVAL_MS && {
    watchOptions: { pollIntervalMs: Number(process.env.WATCH_POLL_INTERVAL_MS) },
  }),
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

export default nextConfig;
