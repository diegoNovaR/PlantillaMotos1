import type { CategoryId } from "@/config/products";

/** Ilustraciones lineales por categoría — se usan como marcador mientras no haya foto real. */
export function CategoryGlyph({ id, className }: { id: CategoryId | "bike" | "person" | "workshop"; className?: string }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (id) {
    case "cascos":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden {...common}>
          <path d="M10 40c0-15 10-26 24-26 11 0 20 8 20 20v6H34c-3 0-5 2-5 5v3H14c-2 0-4-2-4-4z" />
          <path d="M34 34h20M30 24c6 0 12 3 16 10" />
          <path d="M14 48h15" />
        </svg>
      );
    case "guantes":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden {...common}>
          <path d="M22 54V30l-6-8c-2-3 2-6 4-3l6 7V12c0-3 4-3 4 0v14V9c0-3 4-3 4 0v17-14c0-3 4-3 4 0v15-10c0-3 4-3 4 0v20c0 8-4 12-8 15v2H22z" />
          <path d="M22 46h20" />
        </svg>
      );
    case "repuestos":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden {...common}>
          <circle cx="32" cy="32" r="10" />
          <path d="M32 10v6M32 48v6M10 32h6M48 32h6M16.5 16.5l4.2 4.2M43.3 43.3l4.2 4.2M16.5 47.5l4.2-4.2M43.3 20.7l4.2-4.2" />
          <circle cx="32" cy="32" r="3" />
        </svg>
      );
    case "lunas":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden {...common}>
          <path d="M8 30c6-10 16-14 24-14s18 4 24 14c-2 8-10 14-24 14S10 38 8 30z" />
          <path d="M18 26c4-3 9-4 14-4" />
        </svg>
      );
    case "casacas":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden {...common}>
          <path d="M24 10l8 6 8-6 12 6 4 20-6 2-2-10v28H18V28l-2 10-6-2 4-20z" />
          <path d="M32 16v40M24 36h4M36 36h4" />
        </svg>
      );
    case "accesorios":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden {...common}>
          <rect x="14" y="20" width="36" height="28" rx="6" />
          <path d="M24 20v-4c0-2 2-4 4-4h8c2 0 4 2 4 4v4M14 32h36" />
        </svg>
      );
    case "person":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden {...common}>
          <circle cx="32" cy="24" r="9" />
          <path d="M14 54c2-10 9-16 18-16s16 6 18 16" />
        </svg>
      );
    case "workshop":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden {...common}>
          <path d="M8 54V26L32 12l24 14v28" />
          <path d="M18 54V34h28v20M18 42h28" />
        </svg>
      );
    case "bike":
    default:
      return <BikeLine className={className} />;
  }
}

/** Silueta de moto deportiva (marcador del hero). Reemplazar por la foto real recortada. */
export function BikeLine({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 800 440" className={className} aria-hidden fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <g strokeWidth="3">
        {/* ruedas */}
        <circle cx="170" cy="330" r="92" />
        <circle cx="170" cy="330" r="62" strokeWidth="1.5" opacity=".5" />
        <circle cx="170" cy="330" r="14" />
        <circle cx="630" cy="330" r="92" />
        <circle cx="630" cy="330" r="62" strokeWidth="1.5" opacity=".5" />
        <circle cx="630" cy="330" r="14" />
        {/* horquilla */}
        <path d="M630 330 560 150" />
        <path d="M612 330 545 160" strokeWidth="1.5" opacity=".6" />
        {/* basculante */}
        <path d="M170 330 360 300" />
        <path d="M170 330 330 270" strokeWidth="1.5" opacity=".6" />
        {/* chasis y carenado */}
        <path d="M330 300c10-50 40-90 90-104l120-34c30-8 52 0 62 22l18 46c6 16-6 32-24 36l-90 18c-20 4-34 16-40 34l-12 32H360" />
        <path d="M540 162l40-48c10-12 26-14 38-6l26 18c8 6 6 18-4 22l-60 22" />
        <path d="M250 222l120-34c24-6 46-4 60 6" />
        <path d="M250 222c-30 4-56 14-76 34l-30 30 64 4" />
        {/* tanque y asiento */}
        <path d="M400 200c20-30 60-46 110-44" />
        <path d="M250 222l-40-16c-10-4-8-14 2-14h80" />
        {/* motor */}
        <path d="M400 260h80l20 40h-90z" strokeWidth="2" />
        <circle cx="440" cy="300" r="22" strokeWidth="2" />
        {/* escape */}
        <path d="M410 312 270 340l-40 4" strokeWidth="2" />
        {/* manubrio */}
        <path d="M560 150l-30-30h-30" strokeWidth="2.5" />
      </g>
    </svg>
  );
}
