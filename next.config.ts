import type { NextConfig } from "next";

/**
 * GITHUB_PAGES=true → exportación estática (carpeta `out/`) servida bajo
 * /<nombre-repo>. En ese modo no hay servidor: la API de Mercado Pago se
 * excluye y las imágenes no se optimizan. Para producción con pagos usa
 * Vercel u otro hosting con servidor (sin esta variable).
 */
const isPages = process.env.GITHUB_PAGES === "true";
const basePath = isPages ? (process.env.PAGES_BASE_PATH ?? "/PlantillaMotos1") : "";

const nextConfig: NextConfig = {
  ...(isPages && { output: "export", basePath, trailingSlash: true }),
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: {
    unoptimized: isPages,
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
