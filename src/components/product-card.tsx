import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/config/products";
import { asset, formatPrice } from "@/lib/utils";
import { CategoryGlyph } from "./ui/glyphs";

export function ProductCard({ product: p }: { product: Product }) {
  const out = p.stock <= 0;
  return (
    <Link href={`/tienda/${p.slug}`} className="group block">
      <div className="relative aspect-square overflow-hidden rounded-2xl border border-line bg-surface">
        {p.images[0] ? (
          <Image
            src={asset(p.images[0])}
            alt={`${p.brand} ${p.name}`}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_50%_40%,rgb(255_255_255/0.06),transparent_65%)]">
            <CategoryGlyph id={p.category} className="size-1/2 text-fg/30 transition-all duration-700 group-hover:scale-110 group-hover:text-accent/70" />
          </div>
        )}
        <div className="absolute left-3 top-3 flex gap-1.5">
          {p.compareAt && !out && (
            <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold uppercase text-black">
              -{Math.round((1 - p.price / p.compareAt) * 100)}%
            </span>
          )}
          {out && <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] uppercase backdrop-blur">Agotado</span>}
          {!out && p.stock <= 3 && <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] uppercase backdrop-blur">Últimas {p.stock}</span>}
        </div>
      </div>
      <div className="mt-3 px-0.5">
        <p className="text-[11px] uppercase tracking-[0.18em] text-muted">{p.brand}</p>
        <h3 className="mt-0.5 line-clamp-1 font-medium transition-colors group-hover:text-accent">{p.name}</h3>
        <p className="mt-1 text-sm">
          <span className="font-semibold">{formatPrice(p.price)}</span>
          {p.compareAt && <span className="ml-2 text-muted line-through">{formatPrice(p.compareAt)}</span>}
        </p>
      </div>
    </Link>
  );
}
