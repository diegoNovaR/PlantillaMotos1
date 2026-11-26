import { ArrowUpRight, Cog, Gauge, SprayCan, Wrench } from "lucide-react";
import { site } from "@/config/site";
import { waLink } from "@/lib/utils";
import { NumberTicker } from "../ui/number-ticker";
import { Reveal } from "../ui/reveal";
import { DemoBadge } from "../ui/demo-badge";

const icons = { wrench: Wrench, gauge: Gauge, cog: Cog, spray: SprayCan } as const;

export function Stats() {
  return (
    <section aria-label="Cifras" className="border-y border-line">
      <div className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4">
        {site.stats.map((s, i) => (
          <div key={s.label} className={`px-4 py-8 sm:px-6 sm:py-10 ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t md:border-t-0" : ""} md:border-l border-line first:border-l-0`}>
            <p className="font-display text-5xl font-bold sm:text-6xl">
              <NumberTicker value={s.value} decimals={"decimals" in s ? s.decimals : 0} />
              <span className="text-accent">{s.suffix}</span>
            </p>
            <p className="mt-1 text-sm text-muted">{s.label}</p>
          </div>
        ))}
      </div>
      <div className="mx-auto max-w-7xl px-4 pb-4 sm:px-6"><DemoBadge label="Cifras de muestra" /></div>
    </section>
  );
}

export function Services() {
  return (
    <section id="servicios" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-24 sm:px-6 sm:py-32">
      <Reveal className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="mb-3 text-xs uppercase tracking-[0.25em] text-accent">El taller</p>
          <h2 className="max-w-xl text-balance font-display text-5xl font-bold uppercase leading-[0.9] sm:text-7xl">
            Mecánica seria. Sin sorpresas.
          </h2>
        </div>
        <p className="max-w-sm text-muted">Diagnóstico claro, presupuesto antes de tocar tu moto y fotos del avance por WhatsApp.</p>
      </Reveal>

      <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {site.services.map((s, i) => {
          const Icon = icons[s.icon as keyof typeof icons] ?? Wrench;
          return (
            <Reveal key={s.title} delay={i * 0.06} className="h-full">
              <a
                href={waLink(site.messages.service(s.title))}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col bg-surface p-6 transition-colors hover:bg-surface-2 sm:p-7"
              >
                <div className="flex items-start justify-between">
                  <Icon className="size-7 text-accent" strokeWidth={1.5} />
                  <ArrowUpRight className="size-5 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
                </div>
                <h3 className="mt-10 font-display text-2xl font-bold uppercase tracking-wide">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm text-muted">{s.description}</p>
                <p className="mt-6 text-sm font-semibold">{s.price}</p>
              </a>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
