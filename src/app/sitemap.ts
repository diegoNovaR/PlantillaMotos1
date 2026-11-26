import type { MetadataRoute } from "next";
import { products } from "@/config/products";
import { site } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.brand.url;
  return [
    { url: base, priority: 1 },
    { url: `${base}/tienda`, priority: 0.9 },
    ...products.map((p) => ({ url: `${base}/tienda/${p.slug}`, priority: 0.7 })),
  ];
}
