import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories, products } from "@/config/products";
import { cn } from "@/lib/utils";
import { CategoryGlyph } from "../ui/glyphs";
import { Reveal } from "../ui/reveal";

/** Distribución del bento en desktop (6 columnas). */
const layout: Record<string, string> = {
  cascos: "md:col-span-3 md:row-span-2 min-h-[320px] md:min-h-[460px]",
  guantes: "md:col-span-3",
  repuestos: "md:col-span-2",
  lunas: "md:col-span-1",
  casacas: "md:col-span-3",
  accesorios: "col-span-2 md:col-span-3",
};

export function BentoCategories() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32">
      <Reveal className="mb-12 flex items-end justify-between gap-6">
        <div>
          <p className="mb-3 text-xs uppercase tracking-[0.25em] text-accent">La tienda</p>
          <h2 className="font-display text-5xl font-bold uppercase leading-[0.9] sm:text-7xl">Equípate.</h2>
        </div>
        <Link href="/tienda" className="hidden items-center gap-1 text-sm text-muted hover:text-fg sm:inline-flex">
          Ver todo <ArrowUpRight className="size-4" />
        </Link>
      </Reveal>

      <div className="grid auto-rows-[200px] grid-cols-2 gap-3 md:grid-cols-6 md:gap-4">
        {categories.map((c, i) => {
          const count = products.filter((p) => p.category === c.id).length;
          const hero = c.id === "cascos";
          return (
            <Reveal key={c.id} delay={i * 0.05} className={cn(layout[c.id], hero && "col-span-2 row-span-2")}>
              <Link
                href={`/tienda?categoria=${c.id}`}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-line bg-surface p-5 transition-colors duration-500 hover:border-accent/40 sm:p-6"
              >
                <div
                  aria-hidden
                  className="absolute -right-10 -top-10 size-56 rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100"
                  style={{ background: "color-mix(in srgb, var(--accent) 30%, transparent)" }}
                />
                <div className="relative flex items-start justify-between">
                  <span className="text-xs uppercase tracking-[0.2em] text-muted">{String(count).padStart(2, "0")} productos</span>
                  <ArrowUpRight className="size-5 text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent" />
                </div>
                <CategoryGlyph
                  id={c.id}
                  className={cn(
                    "absolute text-fg/15 transition-all duration-700 group-hover:scale-110 group-hover:text-accent/60",
                    hero ? "bottom-10 right-6 size-56 sm:size-72" : "bottom-4 right-4 size-14 sm:size-24 opacity-60 sm:opacity-100",
                  )}
                />
                <div className="relative">
                  <h3 className={cn("font-display font-bold uppercase leading-none", hero ? "text-5xl sm:text-6xl" : "text-2xl sm:text-3xl")}>{c.name}</h3>
                  <p className="mt-1 text-sm text-muted">{c.blurb}</p>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
