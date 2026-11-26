import { site } from "@/config/site";
import { cn } from "@/lib/utils";

/** Etiqueta visible solo en modo demo: marca datos que deben reemplazarse por reales. */
export function DemoBadge({ className, label = "Contenido de muestra" }: { className?: string; label?: string }) {
  if (!site.demo) return null;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-dashed border-accent/50 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-accent/90",
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-accent" />
      {label}
    </span>
  );
}
