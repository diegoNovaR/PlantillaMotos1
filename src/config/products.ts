/**
 * Catálogo de productos — DATOS DE MUESTRA.
 * Reemplaza por el inventario real del cliente (o conéctalo a un CMS/Sheets).
 * Imágenes: rutas en /public/media/products/. Vacío = marcador por categoría.
 */

export type CategoryId =
  | "cascos"
  | "guantes"
  | "repuestos"
  | "lunas"
  | "casacas"
  | "accesorios";

export interface Category {
  id: CategoryId;
  name: string;
  blurb: string;
}

export const categories: Category[] = [
  { id: "cascos", name: "Cascos", blurb: "Certificados DOT / ECE" },
  { id: "guantes", name: "Guantes", blurb: "Agarre y protección" },
  { id: "repuestos", name: "Repuestos", blurb: "Originales y alternativos" },
  { id: "lunas", name: "Lunas y visores", blurb: "Claros, ahumados, iridium" },
  { id: "casacas", name: "Casacas", blurb: "Con protecciones CE" },
  { id: "accesorios", name: "Accesorios", blurb: "Intercomunicadores, maletas" },
];

export interface Variant {
  name: string; // "Talla", "Color"
  options: string[];
}

export interface Product {
  slug: string;
  name: string;
  brand: string;
  category: CategoryId;
  price: number;
  compareAt?: number;
  stock: number;
  images: string[];
  variants: Variant[];
  description: string;
  featured?: boolean;
}

export const products: Product[] = [
  {
    slug: "casco-integral-ls2-ff800-storm",
    name: "Casco integral FF800 Storm",
    brand: "LS2",
    category: "cascos",
    price: 649,
    compareAt: 729,
    stock: 6,
    images: [],
    variants: [
      { name: "Talla", options: ["S", "M", "L", "XL"] },
      { name: "Color", options: ["Negro mate", "Blanco", "Gris"] },
    ],
    description:
      "Calota de policarbonato, visor con Pinlock incluido y gafa solar interna. Homologación ECE 22.06.",
    featured: true,
  },
  {
    slug: "casco-modular-shaft-pro-3900",
    name: "Casco modular Pro 3900",
    brand: "Shaft",
    category: "cascos",
    price: 459,
    stock: 3,
    images: [],
    variants: [
      { name: "Talla", options: ["M", "L", "XL"] },
      { name: "Color", options: ["Negro", "Titanio"] },
    ],
    description: "Mentonera abatible, doble visor y ventilación regulable. Certificación DOT.",
  },
  {
    slug: "guantes-alpinestars-smx-1-air",
    name: "Guantes SMX-1 Air v2",
    brand: "Alpinestars",
    category: "guantes",
    price: 239,
    stock: 12,
    images: [],
    variants: [
      { name: "Talla", options: ["S", "M", "L", "XL"] },
      { name: "Color", options: ["Negro", "Negro/Rojo"] },
    ],
    description: "Malla ventilada, refuerzo en nudillos y punta táctil para el celular.",
    featured: true,
  },
  {
    slug: "guantes-touring-impermeables",
    name: "Guantes touring impermeables",
    brand: "Shaft",
    category: "guantes",
    price: 129,
    stock: 0,
    images: [],
    variants: [{ name: "Talla", options: ["M", "L", "XL"] }],
    description: "Membrana impermeable y forro térmico para rutas de altura.",
  },
  {
    slug: "kit-arrastre-did-520",
    name: "Kit de arrastre 520 VX",
    brand: "DID",
    category: "repuestos",
    price: 289,
    stock: 8,
    images: [],
    variants: [{ name: "Modelo", options: ["150–200 cc", "250 cc", "300–400 cc"] }],
    description: "Cadena con retenes X-Ring, piñón y catalina de acero. Incluye instalación en taller.",
    featured: true,
  },
  {
    slug: "pastillas-freno-ebc-fa",
    name: "Pastillas de freno FA sinterizadas",
    brand: "EBC",
    category: "repuestos",
    price: 95,
    stock: 20,
    images: [],
    variants: [{ name: "Posición", options: ["Delantera", "Posterior"] }],
    description: "Compuesto sinterizado para frenada consistente en lluvia y calor.",
  },
  {
    slug: "aceite-motul-7100-10w40",
    name: "Aceite 7100 10W-40 sintético (1 L)",
    brand: "Motul",
    category: "repuestos",
    price: 69,
    stock: 40,
    images: [],
    variants: [],
    description: "100% sintético, norma JASO MA2. Para motores 4T de alto rendimiento.",
  },
  {
    slug: "visor-iridium-ff800",
    name: "Visor iridium para FF800",
    brand: "LS2",
    category: "lunas",
    price: 149,
    stock: 4,
    images: [],
    variants: [{ name: "Tono", options: ["Azul", "Plata", "Ahumado"] }],
    description: "Tratamiento anti-rayas, preparado para Pinlock. Uso diurno.",
    featured: true,
  },
  {
    slug: "pinlock-70-max-vision",
    name: "Lámina antiempañante Pinlock 70",
    brand: "Pinlock",
    category: "lunas",
    price: 89,
    stock: 15,
    images: [],
    variants: [],
    description: "Elimina el empañamiento del visor en frío y lluvia.",
  },
  {
    slug: "casaca-textil-adventure",
    name: "Casaca textil Adventure",
    brand: "Alpinestars",
    category: "casacas",
    price: 899,
    stock: 2,
    images: [],
    variants: [
      { name: "Talla", options: ["M", "L", "XL"] },
      { name: "Color", options: ["Arena", "Negro"] },
    ],
    description: "Protecciones CE nivel 2 en hombros y codos, forro térmico removible.",
  },
  {
    slug: "intercomunicador-cardo-spirit",
    name: "Intercomunicador Spirit HD",
    brand: "Cardo",
    category: "accesorios",
    price: 499,
    stock: 5,
    images: [],
    variants: [{ name: "Pack", options: ["Individual", "Dúo"] }],
    description: "Audio HD, Bluetooth 5.2 y resistente al agua. Ideal para ruta en pareja.",
  },
  {
    slug: "maletero-top-case-45l",
    name: "Top case 45 L",
    brand: "Shad",
    category: "accesorios",
    price: 379,
    stock: 7,
    images: [],
    variants: [],
    description: "Capacidad para un casco integral, base universal y cerradura con llave.",
  },
];

export const brands = Array.from(new Set(products.map((p) => p.brand))).sort();

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const priceBounds = {
  min: Math.min(...products.map((p) => p.price)),
  max: Math.max(...products.map((p) => p.price)),
};
