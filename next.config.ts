import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    dangerouslyAllowSVG: true,
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'cdn.midas.pyrexxai.com' },
    ],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
  async rewrites() {
    return [
      { source: '/favicon.ico', destination: '/Spotlex-World-Logo.png' },
    ];
  },
  async redirects() {
    return [
      { source: '/about-2', destination: '/about', permanent: true },
      { source: '/about-us', destination: '/about', permanent: true },
      { source: '/contact-us', destination: '/contact', permanent: true },
      {
        source: '/training-registration',
        destination: '/services/training-manpower-development',
        permanent: true,
      },
      { source: '/clean-culture', destination: '/clean-culture-club', permanent: true },
      { source: '/shop', destination: 'https://office.spotlexworld.com/shop', permanent: false },
    ];
  },
};

export default nextConfig;