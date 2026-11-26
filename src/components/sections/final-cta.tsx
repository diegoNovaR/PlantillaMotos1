import { Clock, MapPin, Phone } from "lucide-react";
import { site } from "@/config/site";
import { waLink } from "@/lib/utils";
import { ShineButton } from "../ui/shine-button";
import { WhatsAppIcon } from "../ui/icons";
import { Reveal } from "../ui/reveal";

export function FinalCta() {
  return (
    <section id="contacto" className="grain relative scroll-mt-16 overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: "radial-gradient(70% 80% at 50% 110%, color-mix(in srgb, var(--accent) 35%, transparent), transparent 70%)" }}
      />
      <div className="relative mx-auto max-w-7xl px-4 py-24 text-center sm:px-6 sm:py-36">
        <Reveal>
          <h2 className="mx-auto max-w-4xl text-balance font-display text-6xl font-black uppercase leading-[0.85] sm:text-8xl">
            ¿Tu moto pide atención?
          </h2>
          <p className="mx-auto mt-5 max-w-md text-muted">Escríbenos, cuéntanos qué tiene y te respondemos con un presupuesto.</p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ShineButton href={waLink(site.messages.repair)} external className="px-8 py-4 text-base">
              <WhatsAppIcon className="size-5" /> Escribir por WhatsApp
            </ShineButton>
            <ShineButton href={`tel:+${site.contact.whatsapp}`} variant="ghost" external className="px-8 py-4 text-base">
              <Phone className="size-4" /> Llamar
            </ShineButton>
          </div>
        </Reveal>

        <div className="mx-auto mt-16 grid max-w-3xl gap-px overflow-hidden rounded-2xl border border-line bg-line text-left sm:grid-cols-2">
          <a href={site.contact.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex gap-3 bg-bg/80 p-5 backdrop-blur hover:bg-surface">
            <MapPin className="mt-0.5 size-5 shrink-0 text-accent" />
            <div>
              <p className="font-medium">{site.contact.address}</p>
              <p className="text-sm text-muted">{site.brand.city} · Cómo llegar →</p>
            </div>
          </a>
          <div className="flex gap-3 bg-bg/80 p-5 backdrop-blur">
            <Clock className="mt-0.5 size-5 shrink-0 text-accent" />
            <div className="text-sm">
              {site.contact.hours.map((h) => (
                <p key={h.days}>
                  <span className="text-muted">{h.days}</span> · {h.time}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
