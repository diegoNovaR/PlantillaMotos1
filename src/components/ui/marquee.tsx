import { cn } from "@/lib/utils";

/** Marquee infinito en CSS puro (pausa al pasar el mouse). */
export function Marquee({
  children,
  className,
  duration = "45s",
  reverse,
}: {
  children: React.ReactNode;
  className?: string;
  duration?: string;
  reverse?: boolean;
}) {
  return (
    <div
      className={cn(
        "group flex overflow-hidden [--gap:1rem] [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]",
        className,
      )}
      style={{ ["--duration" as string]: duration }}
    >
      {[0, 1].map((i) => (
        <div
          key={i}
          aria-hidden={i === 1}
          className={cn(
            "flex shrink-0 animate-marquee gap-[var(--gap)] pr-[var(--gap)] group-hover:[animation-play-state:paused]",
            reverse && "[animation-direction:reverse]",
          )}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
