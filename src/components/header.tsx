"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShoppingBag, Menu, X } from "lucide-react";
import { site } from "@/config/site";
import { useCart } from "@/lib/cart";
import { cn, waLink } from "@/lib/utils";
import { WhatsAppIcon } from "./ui/icons";

const nav = [
  { href: "/#servicios", label: "Taller" },
  { href: "/tienda", label: "Tienda" },
  { href: "/#nosotros", label: "Nosotros" },
  { href: "/#contacto", label: "Contacto" },
];

export function Header() {
  const { count, setOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "border-b border-line bg-bg/75 backdrop-blur-xl" : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-baseline gap-2" aria-label={`${site.brand.name} inicio`}>
          <span className="font-display text-2xl font-bold uppercase tracking-[0.08em]">{site.brand.name}</span>
          <span className="hidden text-[10px] uppercase tracking-[0.25em] text-muted sm:inline">{site.brand.tagline}</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="text-sm text-muted transition-colors hover:text-fg">
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={waLink(site.messages.repair)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-black transition hover:brightness-110 sm:inline-flex"
          >
            <WhatsAppIcon className="size-4" /> Agendar
          </a>
          <button
            onClick={() => setOpen(true)}
            className="relative rounded-full p-2.5 hover:bg-white/5"
            aria-label={`Abrir pedido (${count} productos)`}
          >
            <ShoppingBag className="size-5" />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex size-5 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-black">
                {count}
              </span>
            )}
          </button>
          <button className="rounded-full p-2.5 hover:bg-white/5 md:hidden" onClick={() => setMenu((v) => !v)} aria-label="Menú" aria-expanded={menu}>
            {menu ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {menu && (
        <nav className="border-t border-line bg-bg/95 px-4 pb-6 pt-2 backdrop-blur-xl md:hidden" aria-label="Móvil">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setMenu(false)} className="block border-b border-line py-4 font-display text-2xl uppercase tracking-wide">
              {n.label}
            </Link>
          ))}
          <a
            href={waLink(site.messages.repair)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex items-center justify-center gap-2 rounded-full bg-accent py-3.5 font-semibold text-black"
          >
            <WhatsAppIcon className="size-5" /> Agendar por WhatsApp
          </a>
        </nav>
      )}
    </header>
  );
}
