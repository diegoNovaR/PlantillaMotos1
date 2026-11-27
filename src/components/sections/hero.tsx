"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { site } from "@/config/site";
import { asset, waLink } from "@/lib/utils";
import { ShineButton } from "../ui/shine-button";
import { WhatsAppIcon } from "../ui/icons";
import { BikeLine } from "../ui/glyphs";

/** Hero: palabra gigante de la marca detrás, moto real del cliente delante. */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const wordY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "35%"]);
  const bikeY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-12%"]);
  const bikeScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.08]);

  const intro = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { duration: 1, delay, ease: [0.2, 0.7, 0.2, 1] as const } };

  return (
    <section ref={ref} className="grain relative flex min-h-[100svh] flex-col overflow-hidden pt-16">
      {/* halo de luz */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[38%] h-[70vmin] w-[110vmin] -translate-x-1/2 -translate-y-1/2 rounded-[50%] opacity-50 blur-3xl"
        style={{ background: "radial-gradient(closest-side, color-mix(in srgb, var(--accent) 45%, transparent), transparent)" }}
      />

      {/* palabra gigante */}
      <motion.h1
        style={{ y: wordY }}
        className="pointer-events-none relative mt-[8vh] select-none text-center font-display font-black uppercase leading-[0.8] tracking-[-0.02em] sm:mt-[4vh]"
        {...intro(0)}
      >
        <span className="sr-only">
          {site.brand.name} — {site.brand.tagline} en {site.brand.city}
        </span>
        <span
          aria-hidden
          className="block bg-gradient-to-b from-fg via-fg/80 to-fg/0 bg-clip-text text-[31vw] text-transparent md:text-[26vw]"
        >
          {site.brand.heroWord}
        </span>
      </motion.h1>

      {/* moto */}
      <motion.div
        style={{ y: bikeY, scale: bikeScale }}
        className="absolute inset-x-0 top-[26vh] z-10 mx-auto w-[min(960px,104vw)] sm:top-[17vh]"
        {...intro(0.25)}
      >
        {site.hero.bikeImage ? (
          <Image
            src={asset(site.hero.bikeImage)}
            alt={`Moto en el taller de ${site.brand.name}`}
            width={1800}
            height={1000}
            priority
            sizes="(max-width: 768px) 104vw, 1100px"
            className="h-auto w-full drop-shadow-[0_40px_60px_rgba(0,0,0,0.8)]"
          />
        ) : (
          <div className="relative">
            <BikeLine className="h-auto w-full text-fg/85 drop-shadow-[0_0_30px_rgba(0,0,0,0.9)]" />
            <span className="absolute bottom-[2%] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full max-sm:bottom-[-6%] border border-dashed border-line bg-bg/70 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-muted">
              Aquí va la moto real del cliente
            </span>
          </div>
        )}
        <div aria-hidden className="mx-auto -mt-[4%] h-8 w-3/4 rounded-[50%] bg-black/80 blur-2xl" />
      </motion.div>

      {/* copy + CTAs */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-[38%] bg-gradient-to-t from-bg via-bg/85 to-transparent" />
      <div className="relative z-20 mx-auto mt-auto w-full max-w-7xl px-4 pb-10 sm:px-6 sm:pb-14">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <motion.div className="max-w-xl" {...intro(0.45)}>
            <p className="mb-3 text-xs uppercase tracking-[0.25em] text-accent">{site.hero.eyebrow}</p>
            <p className="text-balance font-display text-4xl font-bold uppercase leading-[0.95] sm:text-5xl">{site.hero.title}</p>
            <p className="mt-3 max-w-md text-pretty text-muted">{site.hero.subtitle}</p>
          </motion.div>
          <motion.div className="flex flex-col gap-3 sm:flex-row" {...intro(0.6)}>
            <ShineButton href={waLink(site.messages.repair)} external>
              <WhatsAppIcon className="size-4" /> Agendar reparación
            </ShineButton>
            <ShineButton href="/tienda" variant="ghost">
              Ver tienda <ArrowRight className="size-4" />
            </ShineButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
