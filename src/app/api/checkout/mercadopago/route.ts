import { NextResponse } from "next/server";
import { getProduct } from "@/config/products";
import { site } from "@/config/site";

/**
 * Crea una preferencia de Mercado Pago Checkout Pro y devuelve la URL de pago.
 * Los precios se toman SIEMPRE del catálogo del servidor, nunca del cliente.
 * Requiere MP_ACCESS_TOKEN en .env.local.
 */
export async function POST(req: Request) {
  const token = process.env.MP_ACCESS_TOKEN;
  if (!token) {
    return NextResponse.json({ error: "Mercado Pago no está configurado" }, { status: 501 });
  }

  let body: { lines?: { slug: string; qty: number; options?: Record<string, string> }[] };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Solicitud inválida" }, { status: 400 });
  }

  const items = (body.lines ?? [])
    .map((l) => {
      const p = getProduct(l.slug);
      const qty = Math.min(Math.max(1, Math.floor(Number(l.qty) || 1)), 20);
      if (!p || p.stock <= 0) return null;
      const opts = Object.values(l.options ?? {}).join(" / ");
      return {
        id: p.slug,
        title: `${p.brand} ${p.name}${opts ? ` (${opts})` : ""}`.slice(0, 250),
        quantity: qty,
        unit_price: p.price,
        currency_id: site.currency.code,
      };
    })
    .filter(Boolean);

  if (items.length === 0) {
    return NextResponse.json({ error: "El pedido está vacío" }, { status: 400 });
  }

  const res = await fetch("https://api.mercadopago.com/checkout/preferences", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      items,
      back_urls: {
        success: `${site.brand.url}/gracias`,
        failure: `${site.brand.url}/tienda`,
        pending: `${site.brand.url}/gracias`,
      },
      auto_return: "approved",
    }),
  });

  if (!res.ok) {
    return NextResponse.json({ error: "Mercado Pago rechazó la solicitud" }, { status: 502 });
  }
  const pref = (await res.json()) as { init_point?: string };
  return NextResponse.json({ url: pref.init_point });
}
