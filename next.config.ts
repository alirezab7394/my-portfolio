import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  images: {
    domains: ['alireza-bagheri.top'],
    formats: ['image/webp', 'image/avif'],
  },
  redirects: async () => {
    return [
      {
        source: '/',
        destination: '/en',
        permanent: true,
      },
      {
        source: '/fa',
        destination: '/en',
        permanent: false,
      },
      {
        source: '/fa/:path*',
        destination: '/en/:path*',
        permanent: false,
      },
      {
        source: '/:locale/simple',
        destination: '/:locale',
        permanent: true,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
