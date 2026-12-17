import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async redirects() {
    return [
      {
        source: "/what-we-do/growth-and-performance-marketing",
        destination: "/what-we-do/growth-and-performance",
        permanent: true,
      },
    ];
  },
  // Vercel's image optimizer returns 402 OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED
  // on this project, so serve the original files from public/ as-is.
  images: { unoptimized: true },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
