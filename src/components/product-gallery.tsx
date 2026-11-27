"use client";

import { useState } from "react";
import Image from "next/image";
import type { Product } from "@/config/products";
import { asset, cn } from "@/lib/utils";
import { CategoryGlyph } from "./ui/glyphs";

export function ProductGallery({ product: p }: { product: Product }) {
  const [active, setActive] = useState(0);
  const images = p.images;

  if (images.length === 0) {
    return (
      <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-3xl border border-line bg-surface bg-[radial-gradient(circle_at_50%_40%,rgb(255_255_255/0.07),transparent_65%)]">
        <CategoryGlyph id={p.category} className="size-1/2 text-fg/30" />
        <span className="absolute bottom-5 text-[11px] uppercase tracking-[0.2em] text-muted">Foto real del producto</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col-reverse gap-3 sm:flex-row">
      {images.length > 1 && (
        <div className="flex gap-3 sm:flex-col">
          {images.map((src, i) => (
            <button
              key={src}
              onClick={() => setActive(i)}
              aria-label={`Ver imagen ${i + 1}`}
              className={cn("relative size-16 overflow-hidden rounded-xl border sm:size-20", i === active ? "border-accent" : "border-line opacity-60 hover:opacity-100")}
            >
              <Image src={asset(src)} alt="" fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
      <div className="relative aspect-square flex-1 overflow-hidden rounded-3xl border border-line bg-surface">
        <Image
          src={asset(images[active])}
          alt={`${p.brand} ${p.name}`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 55vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}
