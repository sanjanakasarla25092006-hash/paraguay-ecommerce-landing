import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ConsentBanner } from "@/components/ConsentBanner";
import { es } from "@/data/translations/es";
import { SITE_CONFIG } from "@/data/site-config";

export const metadata: Metadata = {
  title: es.meta.title,
  description: es.meta.description,
  metadataBase: new URL(SITE_CONFIG.brand.domainPlaceholder),
  openGraph: {
    title: es.meta.ogTitle,
    description: es.meta.ogDescription,
    locale: "es_PY",
    alternateLocale: ["en_US"],
    type: "website",
    images: [
      {
        url: "/images/hero-tools.jpg",
        width: 1200,
        height: 675,
        alt: es.hero.imageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: es.meta.ogTitle,
    description: es.meta.ogDescription,
    images: ["/images/hero-tools.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-PY">
      <body className="min-h-screen flex flex-col bg-surface-warm text-charcoal-900">
        <LanguageProvider>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <ConsentBanner />
        </LanguageProvider>
      </body>
    </html>
  );
}
