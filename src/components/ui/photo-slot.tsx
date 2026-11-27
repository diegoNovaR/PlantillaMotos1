import Image from "next/image";
import { asset, cn } from "@/lib/utils";
import { CategoryGlyph } from "./glyphs";
import type { CategoryId } from "@/config/products";

interface PhotoSlotProps {
  src?: string | null;
  alt: string;
  /** Qué foto real va aquí (se muestra mientras falta). */
  hint: string;
  glyph?: CategoryId | "bike" | "person" | "workshop";
  className?: string;
  sizes?: string;
  priority?: boolean;
}

/**
 * Muestra la foto real si existe; si no, un marcador sobrio que indica
 * exactamente qué foto colocar. Así la plantilla nunca usa imágenes de stock.
 */
export function PhotoSlot({ src, alt, hint, glyph = "workshop", className, sizes = "100vw", priority }: PhotoSlotProps) {
  if (src) {
    return (
      <div className={cn("relative overflow-hidden", className)}>
        <Image src={asset(src)} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    );
  }
  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center gap-3 overflow-hidden bg-surface-2 text-muted",
        "bg-[radial-gradient(circle_at_30%_20%,rgb(255_255_255/0.05),transparent_60%)]",
        className,
      )}
      role="img"
      aria-label={alt}
    >
      <CategoryGlyph id={glyph} className="h-1/3 max-h-24 w-auto opacity-60" />
      <span className="px-4 text-center text-[11px] uppercase tracking-[0.18em] opacity-70">{hint}</span>
    </div>
  );
}
