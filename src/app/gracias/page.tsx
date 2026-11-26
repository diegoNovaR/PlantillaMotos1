import type { Metadata } from "next";
import { site } from "@/config/site";
import { waLink } from "@/lib/utils";
import { ShineButton } from "@/components/ui/shine-button";
import { WhatsAppIcon } from "@/components/ui/icons";

export const metadata: Metadata = { title: "¡Gracias por tu compra!", robots: { index: false } };

export default function Gracias() {
  return (
    <div className="mx-auto flex min-h-[80svh] max-w-xl flex-col items-center justify-center px-4 pt-16 text-center">
      <h1 className="font-display text-6xl font-black uppercase leading-[0.9]">¡Gracias!</h1>
      <p className="mt-4 text-muted">Recibimos tu pago. Te escribiremos por WhatsApp para coordinar la entrega.</p>
      <div className="mt-8">
        <ShineButton href={waLink(`Hola ${site.brand.name}, acabo de pagar mi pedido en la web.`)} external>
          <WhatsAppIcon className="size-4" /> Avisar por WhatsApp
        </ShineButton>
      </div>
    </div>
  );
}
