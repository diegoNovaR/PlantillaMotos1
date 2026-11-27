# PlantillaMotos1

Plantilla de landing + tienda para **talleres de motos y venta de accesorios**, con pedidos por WhatsApp.

**Stack:** Next.js 16 (App Router, SSG) · React 19 · TypeScript · Tailwind CSS v4 · Motion · Lenis.

## Arrancar

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Adaptar a un cliente (orden recomendado)

| Qué | Dónde |
|---|---|
| Marca, colores, WhatsApp, horarios, servicios, cifras, reseñas, Yape | `src/config/site.ts` |
| Productos, categorías, marcas, variantes, stock | `src/config/products.ts` |
| Fotos reales (moto del hero, taller, equipo, productos, QR Yape, video) | `public/media/` (ver `LEEME.txt`) |
| Orden de secciones de la landing | `src/app/page.tsx` |
| Tipografías | `src/app/layout.tsx` |

Cuando todo sea real, pon `demo: false` en `site.ts` para ocultar las etiquetas "Contenido de muestra".

> Regla de la plantilla: **nada de fotos de stock ni datos inventados**. Mientras falte una foto real, la web muestra un marcador que dice qué foto va ahí.

## Secciones

1. **Hero** — palabra gigante de la marca detrás y la moto real (PNG recortado) delante, con parallax.
2. **Cifras animadas** (number ticker).
3. **Servicios del taller** — cada tarjeta abre WhatsApp con el servicio prellenado.
4. **Scroll bloqueado** ("Scroll-Locked Video Hero") — el casco se desarma y se vuelve a armar con el scroll.
   - Con video: pon `teardown.video = "/media/teardown.mp4"`; el scroll avanza el video fotograma a fotograma.
   - Sin video: despiece vectorial animado (fallback).
   - Para que el scrubbing sea suave, exporta el MP4 con keyframes frecuentes:
     `ffmpeg -i in.mp4 -an -vcodec libx264 -g 2 -crf 23 -movflags +faststart -vf scale=1280:-2 teardown.mp4`
5. **Bento de categorías** → filtra la tienda.
6. **Destacados** (`featured: true` en el producto).
7. **Reseñas de Google** en marquee.
8. **Nosotros** — foto del taller y equipo.
9. **CTA final** con botón con brillo, dirección y horario.

## Tienda

- `/tienda` — filtros por categoría, marca, precio máximo y stock; orden por precio. Los filtros viven en la URL (se pueden compartir).
- `/tienda/[slug]` — galería, precio, stock, variantes, "Agregar al pedido" y "Pedir por WhatsApp". Página estática con metadata y JSON-LD `Product` para SEO.
- `sitemap.xml` y `robots.txt` generados automáticamente.

## Pedidos y pagos

- **WhatsApp:** el carrito arma el mensaje con productos, variantes, cantidades y total.
- **Yape:** muestra número, titular y QR; el cliente envía la captura por WhatsApp.
- **Mercado Pago (Checkout Pro):** copia `.env.example` a `.env.local`, define `MP_ACCESS_TOKEN` y `NEXT_PUBLIC_MP_ENABLED=true`. La ruta `src/app/api/checkout/mercadopago/route.ts` toma los precios del catálogo del servidor (no del navegador). Requiere desplegar en un hosting con servidor (Vercel, etc.).
- **Culqi:** variables preparadas en `.env.example`; falta integrar Culqi Checkout (JS) + endpoint de cargo. Ver https://docs.culqi.com.

> El stock es informativo (viene de `products.ts`); no se descuenta automáticamente. Para inventario real conecta un CMS o Google Sheets.

## Accesibilidad y rendimiento

- `prefers-reduced-motion`: desactiva Lenis, parallax, contadores y el scroll bloqueado (muestra el despiece estático).
- `next/image` sirve AVIF/WebP con lazy-load; solo el hero se carga con prioridad.
- Todo el sitio se prerenderiza como HTML estático.

## Publicar en GitHub Pages

El workflow `.github/workflows/pages.yml` publica la web en cada push a `main`
(exportación estática en `/<nombre-repo>/`). En Pages no hay servidor, así que
Mercado Pago queda desactivado; WhatsApp y Yape funcionan igual.
Activa Pages en *Settings → Pages → Source: GitHub Actions*.

Prueba local del export: `GITHUB_PAGES=true npm run build` (genera `out/`).
