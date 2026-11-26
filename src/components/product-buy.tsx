"use client";

import { useState } from "react";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import type { Product } from "@/config/products";
import { productMessage, useCart } from "@/lib/cart";
import { cn, waLink } from "@/lib/utils";
import { WhatsAppIcon } from "./ui/icons";

/** Selector de variantes + cantidad, agregar al pedido o pedir directo por WhatsApp. */
export function ProductBuy({ product: p }: { product: Product }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [options, setOptions] = useState<Record<string, string>>(() =>
    Object.fromEntries(p.variants.map((v) => [v.name, v.options[0]])),
  );
  const out = p.stock <= 0;

  return (
    <div className="mt-8 space-y-6">
      {p.variants.map((v) => (
        <fieldset key={v.name}>
          <legend className="mb-2 text-xs uppercase tracking-[0.2em] text-muted">
            {v.name}: <span className="text-fg">{options[v.name]}</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {v.options.map((o) => (
              <button
                key={o}
                onClick={() => setOptions((prev) => ({ ...prev, [v.name]: o }))}
                aria-pressed={options[v.name] === o}
                className={cn(
                  "min-w-12 rounded-full border px-4 py-2 text-sm transition",
                  options[v.name] === o ? "border-fg bg-fg text-bg" : "border-line hover:border-fg/40",
                )}
              >
                {o}
              </button>
            ))}
          </div>
        </fieldset>
      ))}

      <div className="flex gap-3">
        <div className="flex items-center rounded-full border border-line">
          <button className="p-3" aria-label="Menos" onClick={() => setQty((q) => Math.max(1, q - 1))}>
            <Minus className="size-4" />
          </button>
          <span className="w-8 text-center tabular-nums">{qty}</span>
          <button className="p-3" aria-label="Más" onClick={() => setQty((q) => Math.min(Math.max(p.stock, 1), q + 1))}>
            <Plus className="size-4" />
          </button>
        </div>
        <button
          disabled={out}
          onClick={() => add({ slug: p.slug, qty, options })}
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-accent font-semibold text-black transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ShoppingBag className="size-4" /> {out ? "Agotado" : "Agregar al pedido"}
        </button>
      </div>
      <a
        href={waLink(productMessage(p.slug, options, qty))}
        target="_blank"
        rel="noopener noreferrer"
        className="flex w-full items-center justify-center gap-2 rounded-full border border-[#25D366]/50 py-3.5 font-semibold text-[#25D366] transition hover:bg-[#25D366]/10"
      >
        <WhatsAppIcon className="size-5" /> {out ? "Consultar reposición" : "Pedir por WhatsApp"}
      </a>
    </div>
  );
}
