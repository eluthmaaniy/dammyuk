import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: '/gallery', destination: '/results', permanent: true },
      { source: '/reviews', destination: '/', permanent: true },
    ];
  },
};

export default nextConfig;
