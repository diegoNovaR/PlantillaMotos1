import { ArrowRight } from "lucide-react";
import { products } from "@/config/products";
import { ProductCard } from "../product-card";
import { Reveal } from "../ui/reveal";
import { ShineButton } from "../ui/shine-button";

export function Featured() {
  const items = products.filter((p) => p.featured).slice(0, 4);
  return (
    <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 sm:pb-32">
      <Reveal className="mb-8 flex items-end justify-between">
        <h2 className="font-display text-3xl font-bold uppercase sm:text-4xl">Lo más pedido</h2>
      </Reveal>
      <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
        {items.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.06}>
            <ProductCard product={p} />
          </Reveal>
        ))}
      </div>
      <div className="mt-12 flex justify-center">
        <ShineButton href="/tienda" variant="ghost">
          Ver catálogo completo <ArrowRight className="size-4" />
        </ShineButton>
      </div>
    </section>
  );
}
