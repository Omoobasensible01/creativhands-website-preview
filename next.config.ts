import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/creativhands-website-preview',
  assetPrefix: '/creativhands-website-preview/',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  webpack: config => {
    config.parallelism = 128;
    return config;
  },
};

export default nextConfig;
