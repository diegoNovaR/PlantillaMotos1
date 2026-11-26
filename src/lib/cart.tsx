"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProduct } from "@/config/products";
import { site } from "@/config/site";
import { formatPrice } from "@/lib/utils";

export interface CartLine {
  slug: string;
  qty: number;
  /** Variantes elegidas, p. ej. { Talla: "M", Color: "Negro" } */
  options: Record<string, string>;
}

interface CartState {
  lines: CartLine[];
  open: boolean;
  setOpen: (open: boolean) => void;
  add: (line: CartLine) => void;
  setQty: (index: number, qty: number) => void;
  remove: (index: number) => void;
  clear: () => void;
  count: number;
  total: number;
}

const CartContext = createContext<CartState | null>(null);
const STORAGE_KEY = "pm1-cart";

const sameLine = (a: CartLine, b: CartLine) =>
  a.slug === b.slug && JSON.stringify(a.options) === JSON.stringify(b.options);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      // Sincroniza con un sistema externo (localStorage) tras hidratar: evita desajustes SSR.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (raw) setLines((JSON.parse(raw) as CartLine[]).filter((l) => getProduct(l.slug)));
    } catch {
      /* almacenamiento no disponible */
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* ignorar */
    }
  }, [lines]);

  const add = useCallback((line: CartLine) => {
    setLines((prev) => {
      const i = prev.findIndex((l) => sameLine(l, line));
      if (i === -1) return [...prev, line];
      const next = [...prev];
      next[i] = { ...next[i], qty: next[i].qty + line.qty };
      return next;
    });
    setOpen(true);
  }, []);

  const setQty = useCallback((index: number, qty: number) => {
    setLines((prev) => prev.map((l, i) => (i === index ? { ...l, qty: Math.max(1, qty) } : l)));
  }, []);
  const remove = useCallback((index: number) => setLines((prev) => prev.filter((_, i) => i !== index)), []);
  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<CartState>(() => {
    const count = lines.reduce((s, l) => s + l.qty, 0);
    const total = lines.reduce((s, l) => s + (getProduct(l.slug)?.price ?? 0) * l.qty, 0);
    return { lines, open, setOpen, add, setQty, remove, clear, count, total };
  }, [lines, open, add, setQty, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart debe usarse dentro de <CartProvider>");
  return ctx;
}

const describeOptions = (options: Record<string, string>) =>
  Object.entries(options)
    .map(([k, v]) => `${k}: ${v}`)
    .join(", ");

/** Mensaje de pedido prellenado para WhatsApp. */
export function orderMessage(lines: CartLine[], total: number) {
  const items = lines
    .map((l) => {
      const p = getProduct(l.slug);
      if (!p) return "";
      const opts = describeOptions(l.options);
      return `• ${l.qty} × ${p.brand} ${p.name}${opts ? ` (${opts})` : ""} — ${formatPrice(p.price * l.qty)}`;
    })
    .filter(Boolean)
    .join("\n");
  return `Hola ${site.brand.name}, quiero hacer este pedido:\n\n${items}\n\n*Total: ${formatPrice(total)}*\n\n¿Está disponible? Mi nombre es: `;
}

/** Mensaje para un solo producto (botón "Pedir por WhatsApp" en la ficha). */
export function productMessage(slug: string, options: Record<string, string>, qty = 1) {
  const p = getProduct(slug);
  if (!p) return site.messages.general;
  const opts = describeOptions(options);
  return `Hola ${site.brand.name}, me interesa:\n\n• ${qty} × ${p.brand} ${p.name}${opts ? ` (${opts})` : ""} — ${formatPrice(p.price * qty)}\n${site.brand.url}/tienda/${p.slug}\n\n¿Tienen stock?`;
}
