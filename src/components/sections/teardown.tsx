"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { site } from "@/config/site";
import { asset } from "@/lib/utils";

/**
 * Patrón "Scroll-Locked Video Hero": la sección queda fija mientras el scroll
 * avanza un video (desarme → armado). Si aún no hay video del cliente
 * (Higgsfield), se usa un despiece vectorial del casco controlado por el scroll.
 */
export function Teardown() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // 0 → 0.5 se desarma, 0.5 → 1 se vuelve a armar
  const apart = useTransform(scrollYProgress, [0.08, 0.45, 0.6, 0.95], [0, 1, 1, 0]);
  const [step, setStep] = useState(0);
  const steps = site.teardown.steps;

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setStep(Math.min(steps.length - 1, Math.floor(v * steps.length)));
  });

  if (reduce) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <TeardownCopy step={-1} />
        <div className="mx-auto mt-10 max-w-2xl">
          <HelmetExploded apart={null} />
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} className="relative h-[320vh]" aria-label={site.teardown.title}>
      <div className="sticky top-0 flex h-[100svh] flex-col items-center justify-center overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(60% 50% at 50% 55%, color-mix(in srgb, var(--accent) 16%, transparent), transparent 70%)",
          }}
        />
        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-6 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr]">
          <TeardownCopy step={step} />
          <div className="mx-auto w-full max-w-[680px]">
            {site.teardown.video ? (
              <ScrubVideo progress={scrollYProgress} src={site.teardown.video} poster={site.teardown.poster} />
            ) : (
              <HelmetExploded apart={apart} />
            )}
          </div>
        </div>
        <ProgressBar progress={scrollYProgress} />
      </div>
    </section>
  );
}

function TeardownCopy({ step }: { step: number }) {
  return (
    <div>
      <p className="mb-3 text-xs uppercase tracking-[0.25em] text-accent">{site.teardown.eyebrow}</p>
      <h2 className="font-display text-5xl font-bold uppercase leading-[0.9] sm:text-7xl">{site.teardown.title}</h2>
      <ol className="mt-6 hidden space-y-2 sm:block lg:mt-10">
        {site.teardown.steps.map((s, i) => (
          <li
            key={s}
            className={`flex items-center gap-3 text-lg transition-all duration-500 ${step === -1 || i === step ? "text-fg" : "text-muted/50"}`}
          >
            <span className={`h-px transition-all duration-500 ${i === step ? "w-10 bg-accent" : "w-4 bg-line"}`} />
            {s}
          </li>
        ))}
      </ol>
    </div>
  );
}

function ProgressBar({ progress }: { progress: MotionValue<number> }) {
  const scaleX = useTransform(progress, [0, 1], [0, 1]);
  return (
    <div className="absolute inset-x-0 bottom-8 mx-auto h-px w-40 bg-line">
      <motion.div style={{ scaleX }} className="h-full origin-left bg-accent" />
    </div>
  );
}

/** Avanza el video según el scroll (sin reproducirlo). */
function ScrubVideo({ progress, src, poster }: { progress: MotionValue<number>; src: string; poster: string | null }) {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    let raf = 0;
    const unsub = progress.on("change", (p) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (v.duration) v.currentTime = p * v.duration;
      });
    });
    return () => {
      unsub();
      cancelAnimationFrame(raf);
    };
  }, [progress]);
  return (
    <video
      ref={video}
      src={asset(src)}
      poster={poster ? asset(poster) : undefined}
      muted
      playsInline
      preload="auto"
      className="aspect-square w-full object-contain"
    />
  );
}

/* ---------------- despiece vectorial del casco ---------------- */

type Part = { id: string; label: string; dx: number; dy: number; labelAt: [number, number] };
const PARTS: Part[] = [
  { id: "visor", label: "Visor", dx: 105, dy: -45, labelAt: [470, 115] },
  { id: "shell", label: "Calota", dx: 0, dy: -95, labelAt: [250, 40] },
  { id: "eps", label: "EPS", dx: -40, dy: 10, labelAt: [70, 250] },
  { id: "liner", label: "Interior", dx: -110, dy: 95, labelAt: [80, 420] },
  { id: "chin", label: "Mentonera", dx: 90, dy: 110, labelAt: [470, 450] },
];

function useOffset(apart: MotionValue<number>, dx: number, dy: number) {
  const x = useTransform(apart, (a: number) => a * dx);
  const y = useTransform(apart, (a: number) => a * dy);
  return { x, y };
}

function HelmetExploded({ apart }: { apart: MotionValue<number> | null }) {
  return (
    <svg viewBox="0 0 600 500" className="h-auto w-full overflow-visible" role="img" aria-label="Despiece de un casco integral">
      <defs>
        <linearGradient id="shellGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3a3a40" />
          <stop offset=".55" stopColor="#18181b" />
          <stop offset="1" stopColor="#0c0c0e" />
        </linearGradient>
        <linearGradient id="visorGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="var(--accent)" stopOpacity=".85" />
          <stop offset="1" stopColor="#5b2bff" stopOpacity=".6" />
        </linearGradient>
        <linearGradient id="hl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".35" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {apart ? <AnimatedParts apart={apart} /> : <StaticParts />}
    </svg>
  );
}

function StaticParts() {
  return (
    <>
      {PARTS.map((p) => (
        <g key={p.id} transform={`translate(${p.dx} ${p.dy})`}>
          <PartShape id={p.id} />
          <PartLabel part={p} opacity={1} />
        </g>
      ))}
    </>
  );
}

function AnimatedParts({ apart }: { apart: MotionValue<number> }) {
  const labelOpacity = useTransform(apart, [0.6, 1], [0, 1]);
  return (
    <>
      {PARTS.map((p) => (
        <AnimatedPart key={p.id} part={p} apart={apart} labelOpacity={labelOpacity} />
      ))}
    </>
  );
}

function AnimatedPart({ part, apart, labelOpacity }: { part: Part; apart: MotionValue<number>; labelOpacity: MotionValue<number> }) {
  const { x, y } = useOffset(apart, part.dx, part.dy);
  return (
    <motion.g style={{ x, y }}>
      <PartShape id={part.id} />
      <PartLabel part={part} opacity={labelOpacity} />
    </motion.g>
  );
}

function PartLabel({ part, opacity }: { part: Part; opacity: number | MotionValue<number> }) {
  const [lx, ly] = part.labelAt;
  return (
    <motion.g style={{ opacity }}>
      <text
        x={lx - part.dx}
        y={ly - part.dy}
        fill="var(--fg)"
        fontSize="13"
        letterSpacing="2.5"
        style={{ textTransform: "uppercase", fontFamily: "var(--font-body)" }}
      >
        {part.label}
      </text>
      <rect x={lx - part.dx} y={ly - part.dy + 8} width="28" height="1.5" fill="var(--accent)" />
    </motion.g>
  );
}

function PartShape({ id }: { id: string }) {
  switch (id) {
    case "shell":
      return (
        <g>
          <path d="M140 300c-6-110 70-190 175-190 95 0 165 65 175 150l4 40H330c-20 0-36 10-44 28l-10 22H160c-14 0-20-20-20-50z" fill="url(#shellGrad)" stroke="#55555c" strokeWidth="1.2" />
          <path d="M190 190c40-50 95-70 150-62" fill="none" stroke="url(#hl)" strokeWidth="10" strokeLinecap="round" />
          <path d="M215 250h70M215 268h50" stroke="#2c2c31" strokeWidth="4" strokeLinecap="round" />
        </g>
      );
    case "eps":
      return (
        <path d="M168 300c-4-90 58-160 147-160 78 0 136 50 147 120l-130 4c-24 2-40 14-48 34l-6 12H180c-8 0-12-4-12-10z" fill="#2b2b30" stroke="#4a4a52" strokeDasharray="4 4" />
      );
    case "liner":
      return (
        <g>
          <path d="M196 300c0-62 48-120 120-120 52 0 96 30 112 76l-96 4c-28 2-44 16-52 36l-4 10h-70c-6 0-10-2-10-6z" fill="#3b2a24" stroke="#6b4a3c" />
          <path d="M220 290c10-50 40-80 90-86" fill="none" stroke="#7d5848" strokeDasharray="2 5" />
        </g>
      );
    case "visor":
      return (
        <g>
          <path d="M330 260h164c4 36-6 66-30 80H312c-6-30 0-58 18-80z" fill="url(#visorGrad)" stroke="#ffffff30" />
          <path d="M342 272c40-6 90-6 136 0" stroke="#ffffff55" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      );
    case "chin":
      return (
        <g>
          <path d="M276 350l16-10h170c10 0 16 8 12 18l-14 34c-4 10-14 16-26 16H300c-14 0-24-8-26-20z" fill="url(#shellGrad)" stroke="#55555c" />
          <path d="M330 368h90M330 382h70" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" opacity=".8" />
        </g>
      );
    default:
      return null;
  }
}
