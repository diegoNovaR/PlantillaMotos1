import type { Metadata } from "next";
import { Suspense } from "react";
import { Catalog } from "@/components/catalog";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Tienda: cascos, guantes, repuestos y accesorios",
  description: `Cascos, guantes, repuestos, lunas y accesorios para moto en ${site.brand.city}. Pide por WhatsApp o paga con Yape.`,
  alternates: { canonical: "/tienda" },
};

export default function TiendaPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-28 sm:px-6 sm:pt-32">
      <h1 className="font-display text-6xl font-black uppercase leading-[0.85] sm:text-8xl">Tienda</h1>
      <p className="mt-3 max-w-md text-muted">Equipamiento certificado y repuestos con instalación en nuestro taller.</p>
      <Suspense fallback={<div className="mt-10 h-96 animate-pulse rounded-3xl bg-surface" />}>
        <Catalog />
      </Suspense>
    </div>
  );
}
