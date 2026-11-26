import { Star } from "lucide-react";
import { site } from "@/config/site";
import { PhotoSlot } from "../ui/photo-slot";
import { Marquee } from "../ui/marquee";
import { Reveal } from "../ui/reveal";
import { DemoBadge } from "../ui/demo-badge";

export function About() {
  return (
    <section id="nosotros" className="mx-auto max-w-7xl scroll-mt-20 px-4 pb-24 sm:px-6 sm:pb-32">
      <div className="grid gap-4 md:grid-cols-12">
        <Reveal className="md:col-span-7">
          <PhotoSlot
            src={site.workshopPhotos[0]}
            alt={`Taller de ${site.brand.name}`}
            hint="Foto real del taller"
            glyph="workshop"
            className="aspect-[4/3] rounded-3xl md:aspect-auto md:h-full md:min-h-[420px]"
            sizes="(max-width: 768px) 100vw, 60vw"
          />
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col justify-between gap-8 rounded-3xl border border-line bg-surface p-6 sm:p-8 md:col-span-5">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.25em] text-accent">Nosotros</p>
            <h2 className="font-display text-4xl font-bold uppercase leading-[0.9] sm:text-5xl">Gente de moto, para gente de moto.</h2>
            <p className="mt-4 text-muted">
              Reemplaza este párrafo con la historia real del taller: desde cuándo, qué marcas atienden y por qué los eligen.
            </p>
          </div>
          <ul className="grid grid-cols-3 gap-3">
            {site.team.map((m, i) => (
              <li key={i}>
                <PhotoSlot src={m.photo} alt={`${m.name}, ${m.role}`} hint="Foto" glyph="person" className="aspect-[4/5] rounded-2xl" sizes="140px" />
                <p className="mt-2 truncate text-sm font-medium">{m.name}</p>
                <p className="truncate text-xs text-muted">{m.role}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <section aria-label="Reseñas de Google" className="overflow-hidden border-y border-line py-16">
      <div className="mx-auto mb-8 flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex text-accent">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-5 fill-current" />
            ))}
          </div>
          <p className="text-sm text-muted">Reseñas en Google</p>
          <DemoBadge label="Reemplazar por reseñas reales" />
        </div>
        <a href={site.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="text-sm underline-offset-4 hover:underline">
          Ver todas en Google →
        </a>
      </div>
      <Marquee duration="60s">
        {site.reviews.map((r, i) => (
          <figure key={i} className="w-[300px] shrink-0 rounded-2xl border border-line bg-surface p-5 sm:w-[360px]">
            <div className="flex gap-0.5 text-accent">
              {Array.from({ length: 5 }).map((_, s) => (
                <Star key={s} className={`size-3.5 ${s < r.rating ? "fill-current" : "opacity-30"}`} />
              ))}
            </div>
            <blockquote className="mt-3 text-pretty text-[15px] leading-relaxed">“{r.text}”</blockquote>
            <figcaption className="mt-4 text-sm text-muted">{r.author}</figcaption>
          </figure>
        ))}
      </Marquee>
    </section>
  );
}
