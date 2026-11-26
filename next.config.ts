import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // next/image sirve AVIF/WebP automáticamente según el navegador.
    formats: ["image/avif", "image/webp"],
  },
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
