import Link from "next/link";
import { site } from "@/config/site";
import { categories } from "@/config/products";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-4xl font-bold uppercase tracking-[0.06em]">{site.brand.name}</p>
          <p className="mt-2 max-w-xs text-sm text-muted">
            {site.brand.tagline} en {site.brand.city}. {site.contact.address}.
          </p>
        </div>
        <div>
          <p className="mb-3 text-xs uppercase tracking-[0.2em] text-muted">Tienda</p>
          <ul className="space-y-2 text-sm">
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={`/tienda?categoria=${c.id}`} className="hover:text-accent">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-3 text-xs uppercase tracking-[0.2em] text-muted">Síguenos</p>
          <ul className="space-y-2 text-sm">
            <li><a href={site.contact.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-accent">Instagram</a></li>
            <li><a href={site.contact.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-accent">Facebook</a></li>
            <li><a href={site.contact.tiktok} target="_blank" rel="noopener noreferrer" className="hover:text-accent">TikTok</a></li>
            <li><a href={`mailto:${site.contact.email}`} className="hover:text-accent">{site.contact.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line py-5 text-center text-xs text-muted">
        © {new Date().getFullYear()} {site.brand.name}. Todos los derechos reservados.
      </div>
    </footer>
  );
}
