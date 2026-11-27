"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, X, Trash2, QrCode, CreditCard } from "lucide-react";
import { getProduct } from "@/config/products";
import { site } from "@/config/site";
import { orderMessage, useCart } from "@/lib/cart";
import { asset, formatPrice, waLink } from "@/lib/utils";
import { WhatsAppIcon } from "./ui/icons";
import { CategoryGlyph } from "./ui/glyphs";

export function CartDrawer() {
  const { lines, open, setOpen, setQty, remove, total } = useCart();
  const [yape, setYape] = useState(false);
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  async function payWithMercadoPago() {
    setPaying(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout/mercadopago", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lines }),
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) throw new Error(data.error ?? "No se pudo iniciar el pago");
      window.location.href = data.url;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error de pago");
      setPaying(false);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Tu pedido"
            data-lenis-prevent
            className="fixed inset-y-0 right-0 z-[61] flex w-full max-w-md flex-col border-l border-line bg-surface"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 300 }}
          >
            <header className="flex items-center justify-between border-b border-line px-5 py-4">
              <h2 className="font-display text-2xl uppercase tracking-wide">Tu pedido</h2>
              <button onClick={() => setOpen(false)} className="rounded-full p-2 hover:bg-white/5" aria-label="Cerrar">
                <X className="size-5" />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {lines.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 text-center text-muted">
                  <CategoryGlyph id="cascos" className="size-16 opacity-50" />
                  <p>Tu pedido está vacío.</p>
                  <Link href="/tienda" onClick={() => setOpen(false)} className="text-accent underline-offset-4 hover:underline">
                    Ver la tienda
                  </Link>
                </div>
              ) : (
                <ul className="space-y-4">
                  {lines.map((line, i) => {
                    const p = getProduct(line.slug);
                    if (!p) return null;
                    return (
                      <li key={`${line.slug}-${i}`} className="flex gap-3">
                        <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-surface-2 text-muted">
                          {p.images[0] ? (
                            <Image src={asset(p.images[0])} alt={p.name} fill sizes="80px" className="object-cover" />
                          ) : (
                            <CategoryGlyph id={p.category} className="absolute inset-0 m-auto size-10 opacity-60" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs uppercase tracking-widest text-muted">{p.brand}</p>
                          <p className="truncate font-medium">{p.name}</p>
                          {Object.keys(line.options).length > 0 && (
                            <p className="text-xs text-muted">{Object.values(line.options).join(" · ")}</p>
                          )}
                          <div className="mt-2 flex items-center justify-between">
                            <div className="flex items-center rounded-full border border-line">
                              <button className="p-1.5" aria-label="Quitar uno" onClick={() => setQty(i, line.qty - 1)}>
                                <Minus className="size-3.5" />
                              </button>
                              <span className="w-6 text-center text-sm tabular-nums">{line.qty}</span>
                              <button className="p-1.5" aria-label="Agregar uno" onClick={() => setQty(i, line.qty + 1)}>
                                <Plus className="size-3.5" />
                              </button>
                            </div>
                            <span className="text-sm font-semibold">{formatPrice(p.price * line.qty)}</span>
                            <button onClick={() => remove(i)} aria-label="Eliminar" className="p-1.5 text-muted hover:text-fg">
                              <Trash2 className="size-4" />
                            </button>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {lines.length > 0 && (
              <footer className="space-y-3 border-t border-line px-5 py-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-muted">Total</span>
                  <span className="font-display text-3xl">{formatPrice(total)}</span>
                </div>
                <a
                  href={waLink(orderMessage(lines, total))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] py-3.5 font-semibold text-black transition hover:brightness-110"
                >
                  <WhatsAppIcon className="size-5" /> Enviar pedido por WhatsApp
                </a>
                <div className="grid grid-cols-2 gap-2 [&>*:only-child]:col-span-2">
                  {site.payments.yape.enabled && (
                    <button
                      onClick={() => setYape((v) => !v)}
                      className="flex items-center justify-center gap-2 rounded-full border border-line py-3 text-sm hover:bg-white/5"
                      aria-expanded={yape}
                    >
                      <QrCode className="size-4" /> Pagar con Yape
                    </button>
                  )}
                  {site.payments.mercadoPago.enabled && (
                    <button
                      onClick={payWithMercadoPago}
                      disabled={paying}
                      className="flex items-center justify-center gap-2 rounded-full border border-line py-3 text-sm hover:bg-white/5 disabled:opacity-50"
                    >
                      <CreditCard className="size-4" /> {paying ? "Redirigiendo…" : "Tarjeta (Mercado Pago)"}
                    </button>
                  )}
                </div>
                {error && <p className="text-sm text-red-400">{error}</p>}
                {yape && (
                  <div className="rounded-2xl border border-line bg-surface-2 p-4 text-sm">
                    <div className="flex gap-4">
                      <div className="relative size-28 shrink-0 overflow-hidden rounded-xl bg-white/5">
                        {site.payments.yape.qr ? (
                          <Image src={asset(site.payments.yape.qr)} alt="QR de Yape" fill sizes="112px" className="object-contain" />
                        ) : (
                          <span className="absolute inset-0 flex items-center justify-center p-2 text-center text-[10px] uppercase tracking-widest text-muted">
                            QR de Yape del negocio
                          </span>
                        )}
                      </div>
                      <div className="space-y-1">
                        <p className="text-muted">Yapea {formatPrice(total)} a:</p>
                        <p className="font-display text-2xl tracking-wide">{site.payments.yape.number}</p>
                        <p className="text-muted">{site.payments.yape.holder}</p>
                      </div>
                    </div>
                    <p className="mt-3 text-muted">Luego envía la captura por WhatsApp con el botón verde y confirmamos tu pedido.</p>
                  </div>
                )}
                <p className="text-center text-xs text-muted">Precios en soles. Confirmamos stock y envío por WhatsApp.</p>
              </footer>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
