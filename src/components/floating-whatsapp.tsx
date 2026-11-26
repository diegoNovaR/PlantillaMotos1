import { site } from "@/config/site";
import { waLink } from "@/lib/utils";
import { WhatsAppIcon } from "./ui/icons";

/** Botón flotante de WhatsApp, siempre visible. */
export function FloatingWhatsApp() {
  return (
    <a
      href={waLink(site.messages.general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-black shadow-[0_10px_30px_-8px_rgba(37,211,102,0.7)] transition hover:scale-105"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/40 [animation-duration:2.4s]" />
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
