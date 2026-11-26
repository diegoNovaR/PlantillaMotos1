import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Manrope } from "next/font/google";
import "./globals.css";
import { site } from "@/config/site";
import { CartProvider } from "@/lib/cart";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CartDrawer } from "@/components/cart-drawer";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { SmoothScroll } from "@/components/ui/smooth-scroll";

const display = Big_Shoulders({ variable: "--font-display", subsets: ["latin"], weight: ["500", "700", "900"] });
const body = Manrope({ variable: "--font-body", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.brand.url),
  title: {
    default: `${site.brand.name} — ${site.brand.tagline} en ${site.brand.city}`,
    template: `%s | ${site.brand.name}`,
  },
  description: site.hero.subtitle,
  openGraph: { type: "website", locale: "es_PE", siteName: site.brand.name },
};

export const viewport: Viewport = { themeColor: "#0b0b0c" };

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "MotorcycleRepair",
  name: site.brand.name,
  url: site.brand.url,
  telephone: site.contact.phoneDisplay,
  address: { "@type": "PostalAddress", streetAddress: site.contact.address, addressLocality: site.brand.city, addressCountry: site.brand.country },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${display.variable} ${body.variable}`} style={{ ["--accent" as string]: site.accent }}>
      <body className="min-h-dvh">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }} />
        <CartProvider>
          <SmoothScroll />
          <Header />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
          <FloatingWhatsApp />
        </CartProvider>
      </body>
    </html>
  );
}
