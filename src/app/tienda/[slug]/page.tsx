import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, ShieldCheck, Truck, Wrench } from "lucide-react";
import { categories, getProduct, products } from "@/config/products";
import { site } from "@/config/site";
import { formatPrice } from "@/lib/utils";
import { ProductGallery } from "@/components/product-gallery";
import { ProductBuy } from "@/components/product-buy";
import { ProductCard } from "@/components/product-card";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/tienda/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  const title = `${p.brand} ${p.name}`;
  const description = `${p.description} ${formatPrice(p.price)} en ${site.brand.city}. Pide por WhatsApp.`;
  return {
    title,
    description,
    alternates: { canonical: `/tienda/${p.slug}` },
    openGraph: { title, description, type: "website", images: p.images[0] ? [p.images[0]] : undefined },
  };
}

export default async function ProductPage({ params }: PageProps<"/tienda/[slug]">) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const category = categories.find((c) => c.id === p.category);
  const related = products.filter((r) => r.category === p.category && r.slug !== p.slug).slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${p.brand} ${p.name}`,
    brand: { "@type": "Brand", name: p.brand },
    description: p.description,
    sku: p.slug,
    image: p.images.map((i) => `${site.brand.url}${i}`),
    offers: {
      "@type": "Offer",
      price: p.price,
      priceCurrency: site.currency.code,
      availability: p.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      url: `${site.brand.url}/tienda/${p.slug}`,
    },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-24 sm:px-6 sm:pt-28">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Ruta" className="mb-6 flex items-center gap-1 text-sm text-muted">
        <Link href="/tienda" className="inline-flex items-center gap-1 hover:text-fg">
          <ChevronLeft className="size-4" /> Tienda
        </Link>
        <span>/</span>
        <Link href={`/tienda?categoria=${p.category}`} className="hover:text-fg">
          {category?.name}
        </Link>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <ProductGallery product={p} />

        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="text-xs uppercase tracking-[0.25em] text-accent">{p.brand}</p>
          <h1 className="mt-2 font-display text-5xl font-bold uppercase leading-[0.9] sm:text-6xl">{p.name}</h1>
          <div className="mt-5 flex items-baseline gap-3">
            <span className="font-display text-4xl font-bold">{formatPrice(p.price)}</span>
            {p.compareAt && <span className="text-lg text-muted line-through">{formatPrice(p.compareAt)}</span>}
          </div>
          <p className="mt-2 text-sm">
            {p.stock > 5 ? (
              <span className="text-emerald-400">● En stock</span>
            ) : p.stock > 0 ? (
              <span className="text-amber-400">● Quedan {p.stock} unidades</span>
            ) : (
              <span className="text-muted">● Agotado — consúltanos por reposición</span>
            )}
          </p>
          <p className="mt-6 text-pretty leading-relaxed text-muted">{p.description}</p>

          <ProductBuy product={p} />

          <ul className="mt-8 grid gap-3 border-t border-line pt-6 text-sm text-muted">
            <li className="flex items-center gap-3"><ShieldCheck className="size-4 text-accent" /> Producto original con garantía</li>
            <li className="flex items-center gap-3"><Wrench className="size-4 text-accent" /> Instalación en taller disponible</li>
            <li className="flex items-center gap-3"><Truck className="size-4 text-accent" /> Envíos a todo el Perú</li>
          </ul>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-24">
          <h2 className="mb-8 font-display text-3xl font-bold uppercase">También te puede servir</h2>
          <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
            {related.map((r) => (
              <ProductCard key={r.slug} product={r} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
