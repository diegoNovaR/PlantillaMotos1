/**
 * ============================================================
 *  CONFIGURACIÓN DE LA PLANTILLA — edita SOLO este archivo
 *  (y src/config/products.ts) para adaptar la web a un cliente.
 * ============================================================
 *
 * Fotos: coloca las fotos REALES del negocio en /public/media/ con los
 * nombres indicados. Mientras una ruta sea `null`, la web muestra un
 * marcador elegante que indica qué foto falta. Nunca uses fotos de stock.
 */

export const site = {
  /** Muestra la etiqueta "Contenido de muestra" en datos de ejemplo. Ponlo en false al publicar. */
  demo: true,

  brand: {
    name: "TORQUE",
    /** Palabra gigante detrás de la moto en el hero. */
    heroWord: "TORQUE",
    tagline: "Taller & Moto Store",
    city: "Arequipa",
    country: "PE",
    url: "https://diegonovar.github.io/PlantillaMotos1",
  },

  /** Color de acento (cualquier color CSS). */
  accent: "#ff5a1f",

  contact: {
    /** Número en formato internacional, sin "+" ni espacios. */
    whatsapp: "51999999999",
    phoneDisplay: "+51 999 999 999",
    email: "hola@tu-dominio.pe",
    address: "Av. Ejemplo 123, Cercado",
    mapsUrl: "https://maps.google.com/?q=Arequipa",
    hours: [
      { days: "Lun – Vie", time: "9:00 – 19:00" },
      { days: "Sábado", time: "9:00 – 14:00" },
    ],
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    tiktok: "https://tiktok.com/",
  },

  /** Mensajes prellenados de WhatsApp. */
  messages: {
    general: "Hola, vi su web y quisiera más información.",
    service: (service: string) =>
      `Hola, quiero agendar un servicio de *${service}* para mi moto. Marca/modelo: `,
    repair: "Hola, quiero agendar una revisión para mi moto. Marca/modelo: ",
  },

  hero: {
    eyebrow: "Taller especializado · Repuestos originales",
    title: "Tu moto, en manos que la entienden.",
    subtitle:
      "Mantenimiento, diagnóstico y accesorios premium. Agenda en un mensaje.",
    /** PNG/WebP con fondo transparente de la moto REAL del cliente. Ej: "/media/hero-moto.webp" */
    bikeImage: null as string | null,
  },

  stats: [
    { value: 12, suffix: "+", label: "años en el taller" },
    { value: 4800, suffix: "+", label: "motos atendidas" },
    { value: 4.9, suffix: "★", label: "en Google", decimals: 1 },
    { value: 48, suffix: "h", label: "entrega promedio" },
  ],

  services: [
    {
      title: "Mantenimiento preventivo",
      description: "Aceite, filtros, frenos y transmisión según el manual.",
      price: "Desde S/ 120",
      icon: "wrench",
    },
    {
      title: "Diagnóstico electrónico",
      description: "Escáner para inyección, sensores y tablero.",
      price: "Desde S/ 80",
      icon: "gauge",
    },
    {
      title: "Motor y suspensión",
      description: "Reparación mayor, retenes, barras y amortiguadores.",
      price: "Cotización",
      icon: "cog",
    },
    {
      title: "Pintura y carrocería",
      description: "Carenados, detallado y protección cerámica.",
      price: "Cotización",
      icon: "spray",
    },
  ],

  /** Sección con scroll bloqueado. Si `video` existe se reproduce con el scroll. */
  teardown: {
    eyebrow: "Precisión",
    title: "Conocemos cada pieza.",
    steps: [
      "Calota de policarbonato",
      "EPS de absorción",
      "Visor anti-rayas",
      "Interior desmontable",
    ],
    /** Video generado (p. ej. Higgsfield) del casco/motor desarmándose. MP4/WebM, sin audio. */
    video: null as string | null,
    poster: null as string | null,
  },

  /** Fotos REALES del taller y equipo. */
  team: [
    { name: "Nombre Apellido", role: "Jefe de taller", photo: null as string | null },
    { name: "Nombre Apellido", role: "Mecánico especialista", photo: null as string | null },
    { name: "Nombre Apellido", role: "Asesor de tienda", photo: null as string | null },
  ],
  workshopPhotos: [null, null] as (string | null)[],

  /**
   * Reseñas: copia reseñas REALES de Google Maps (con permiso) o conecta la
   * Places API. Las de abajo son de muestra y se marcan como tales.
   */
  reviews: [
    { author: "Cliente 1", rating: 5, text: "Reemplaza este texto por una reseña real de Google." },
    { author: "Cliente 2", rating: 5, text: "Las reseñas reales generan más confianza que cualquier diseño." },
    { author: "Cliente 3", rating: 5, text: "Copia el texto, nombre y estrellas tal como aparecen en Google." },
    { author: "Cliente 4", rating: 5, text: "Pide permiso al cliente o usa la API oficial de Google Places." },
    { author: "Cliente 5", rating: 4, text: "Incluye también reseñas de 4 estrellas: se ven más auténticas." },
  ],
  googleReviewsUrl: "https://maps.google.com/",

  payments: {
    yape: {
      enabled: true,
      number: "999 999 999",
      holder: "Nombre del titular",
      /** Imagen del QR de Yape del negocio. Ej: "/media/yape-qr.webp" */
      qr: null as string | null,
    },
    /** Requiere MP_ACCESS_TOKEN en .env.local (ver README). */
    mercadoPago: { enabled: process.env.NEXT_PUBLIC_MP_ENABLED === "true" },
    /** Requiere llaves de Culqi (ver README). */
    culqi: { enabled: process.env.NEXT_PUBLIC_CULQI_ENABLED === "true" },
  },

  currency: { code: "PEN", symbol: "S/" },
} as const;

export type Site = typeof site;
