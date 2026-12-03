const { PHASE_DEVELOPMENT_SERVER } = require("next/constants");

/** @type {import('next').NextConfig} */
module.exports = (phase) => ({
  reactStrictMode: true,
  // Keep production builds from overwriting a running development server's chunks.
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
  async rewrites() {
    if (phase !== PHASE_DEVELOPMENT_SERVER || process.env.LOCAL_USE_PRODUCTION_API !== "true") return [];
    return [{
      source: "/production-api/:path*",
      destination: "https://vomamxenang-backend.vercel.app/api/v1/:path*",
    }];
  },
  async redirects() {
    return Object.entries(require("./config/day2-media-redirects.json")).map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'evgd1ro8jvugg2yw.public.blob.vercel-storage.com',
        port: '',
        pathname: '/content/**',
      },
    ],

  },

});
