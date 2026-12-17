import React from "react";
import { Hero } from "@/components/Hero";
import { CategorySection } from "@/components/CategorySection";
import { FeaturedProducts } from "@/components/FeaturedProducts";
import { PromoBanner } from "@/components/PromoBanner";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { HowItWorks } from "@/components/HowItWorks";
import { DeliverySection } from "@/components/DeliverySection";
import { PaymentSection } from "@/components/PaymentSection";
import { FaqSection } from "@/components/FaqSection";
import { ContactSection } from "@/components/ContactSection";
import { FEATURED_DEMO_PRODUCTS } from "@/data/products";
import { SITE_CONFIG } from "@/data/site-config";

export default function LandingPage() {
  // Structured data strictly matching visible sample products on the page
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${SITE_CONFIG.brand.name} — Productos destacados (Muestra)`,
    itemListElement: FEATURED_DEMO_PRODUCTS.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        name: product.es.name,
        sku: product.sku,
        image: `${SITE_CONFIG.brand.domainPlaceholder}${product.image}`,
        description: product.es.shortSpec,
        offers: {
          "@type": "Offer",
          priceCurrency: "PYG",
          price: product.demoPromoPricePyg ?? product.pricePyg,
          url: `${SITE_CONFIG.brand.domainPlaceholder}${product.href}`,
        },
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Hero />
      <CategorySection />
      <FeaturedProducts />
      <PromoBanner />
      <WhyChooseUs />
      <HowItWorks />
      <DeliverySection />
      <PaymentSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
