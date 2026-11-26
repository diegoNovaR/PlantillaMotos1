import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "accent" | "ghost";
  className?: string;
  external?: boolean;
};

/** CTA con brillo que recorre el botón (patrón Magic UI "shiny button"). */
export function ShineButton({ href, children, variant = "accent", className, external }: Props) {
  const base =
    "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide transition-transform duration-300 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";
  const styles =
    variant === "accent"
      ? "bg-accent text-black shadow-[0_10px_40px_-12px_var(--accent)] hover:-translate-y-0.5"
      : "border border-line bg-white/[0.03] text-fg backdrop-blur hover:bg-white/[0.07]";
  const content = (
    <>
      {variant === "accent" && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-shine bg-gradient-to-r from-transparent via-white/60 to-transparent"
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </>
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cn(base, styles, className)}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cn(base, styles, className)}>
      {content}
    </Link>
  );
}
