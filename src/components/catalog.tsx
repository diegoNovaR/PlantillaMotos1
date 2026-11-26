"use client";

import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { brands, categories, priceBounds, products, type CategoryId } from "@/config/products";
import { cn, formatPrice } from "@/lib/utils";
import { ProductCard } from "./product-card";
import { DemoBadge } from "./ui/demo-badge";

type Sort = "relevancia" | "precio-asc" | "precio-desc";

/** Catálogo con filtros por categoría, marca y precio. Los filtros viven en la URL (compartibles). */
export function Catalog() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [panel, setPanel] = useState(false);

  const category = params.get("categoria") as CategoryId | null;
  const selectedBrands = params.get("marca")?.split(",").filter(Boolean) ?? [];
  const maxPrice = Number(params.get("max")) || priceBounds.max;
  const sort = (params.get("orden") as Sort) || "relevancia";
  const onlyStock = params.get("stock") === "1";

  function update(next: Record<string, string | null>) {
    const sp = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(next)) {
      if (v === null || v === "") sp.delete(k);
      else sp.set(k, v);
    }
    const qs = sp.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  const toggleBrand = (b: string) => {
    const set = new Set(selectedBrands);
    if (set.has(b)) set.delete(b);
    else set.add(b);
    update({ marca: [...set].join(",") || null });
  };

  const results = (() => {
    const list = products.filter(
      (p) =>
        (!category || p.category === category) &&
        (selectedBrands.length === 0 || selectedBrands.includes(p.brand)) &&
        p.price <= maxPrice &&
        (!onlyStock || p.stock > 0),
    );
    if (sort === "precio-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "precio-desc") list.sort((a, b) => b.price - a.price);
    return list;
  })();

  const activeFilters = (category ? 1 : 0) + selectedBrands.length + (maxPrice < priceBounds.max ? 1 : 0) + (onlyStock ? 1 : 0);

  const filters = (
    <div className="space-y-8">
      <fieldset>
        <legend className="mb-3 text-xs uppercase tracking-[0.2em] text-muted">Marca</legend>
        <div className="flex flex-wrap gap-2">
          {brands.map((b) => (
            <button
              key={b}
              onClick={() => toggleBrand(b)}
              aria-pressed={selectedBrands.includes(b)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-sm transition",
                selectedBrands.includes(b) ? "border-accent bg-accent/15 text-fg" : "border-line text-muted hover:text-fg",
              )}
            >
              {b}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-3 flex w-full justify-between text-xs uppercase tracking-[0.2em] text-muted">
          <span>Precio máximo</span>
          <span className="text-fg">{formatPrice(maxPrice)}</span>
        </legend>
        <input
          type="range"
          min={priceBounds.min}
          max={priceBounds.max}
          step={10}
          value={maxPrice}
          onChange={(e) => update({ max: Number(e.target.value) >= priceBounds.max ? null : e.target.value })}
          className="w-full accent-[var(--accent)]"
          aria-label="Precio máximo"
        />
        <div className="mt-1 flex justify-between text-xs text-muted">
          <span>{formatPrice(priceBounds.min)}</span>
          <span>{formatPrice(priceBounds.max)}</span>
        </div>
      </fieldset>
      <label className="flex cursor-pointer items-center gap-3 text-sm">
        <input type="checkbox" checked={onlyStock} onChange={(e) => update({ stock: e.target.checked ? "1" : null })} className="size-4 accent-[var(--accent)]" />
        Solo con stock
      </label>
      {activeFilters > 0 && (
        <button onClick={() => router.replace(pathname, { scroll: false })} className="text-sm text-accent underline-offset-4 hover:underline">
          Limpiar filtros
        </button>
      )}
    </div>
  );

  return (
    <div className="mt-10">
      {/* categorías */}
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
        <CategoryChip active={!category} onClick={() => update({ categoria: null })}>
          Todo
        </CategoryChip>
        {categories.map((c) => (
          <CategoryChip key={c.id} active={category === c.id} onClick={() => update({ categoria: c.id })}>
            {c.name}
          </CategoryChip>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between gap-4 border-y border-line py-3">
        <div className="flex items-center gap-3">
          <p className="whitespace-nowrap text-sm text-muted">
            {results.length} {results.length === 1 ? "producto" : "productos"}
          </p>
          <DemoBadge className="hidden sm:inline-flex" label="Catálogo de muestra" />
        </div>
        <div className="flex items-center gap-2">
          <select
            value={sort}
            onChange={(e) => update({ orden: e.target.value === "relevancia" ? null : e.target.value })}
            className="w-32 rounded-full border border-line bg-surface px-3 py-2 text-sm sm:w-auto"
            aria-label="Ordenar"
          >
            <option value="relevancia">Relevancia</option>
            <option value="precio-asc">Precio: menor a mayor</option>
            <option value="precio-desc">Precio: mayor a menor</option>
          </select>
          <button onClick={() => setPanel(true)} className="flex items-center gap-2 rounded-full border border-line px-3 py-2 text-sm lg:hidden">
            <SlidersHorizontal className="size-4" /> Filtros{activeFilters > 0 && ` (${activeFilters})`}
          </button>
        </div>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block">{filters}</aside>

        {results.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3">
            {results.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-line p-12 text-center text-muted">
            No hay productos con esos filtros.
          </div>
        )}
      </div>

      {/* panel de filtros móvil */}
      {panel && (
        <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="Filtros">
          <div className="absolute inset-0 bg-black/60" onClick={() => setPanel(false)} />
          <div className="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-3xl border-t border-line bg-surface p-6" data-lenis-prevent>
            <div className="mb-6 flex items-center justify-between">
              <p className="font-display text-2xl uppercase">Filtros</p>
              <button onClick={() => setPanel(false)} aria-label="Cerrar" className="p-2">
                <X className="size-5" />
              </button>
            </div>
            {filters}
            <button onClick={() => setPanel(false)} className="mt-8 w-full rounded-full bg-accent py-3.5 font-semibold text-black">
              Ver {results.length} productos
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function CategoryChip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "shrink-0 rounded-full px-4 py-2 text-sm font-medium transition",
        active ? "bg-fg text-bg" : "border border-line text-muted hover:text-fg",
      )}
    >
      {children}
    </button>
  );
}
