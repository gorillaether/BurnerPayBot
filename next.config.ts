import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Static export configuration for Firebase Hosting
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  },

  // Add this rewrites function to proxy API requests
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'https://did-api.gorillaether.com/:path*',
      },
    ];
  },
};

export default nextConfig;