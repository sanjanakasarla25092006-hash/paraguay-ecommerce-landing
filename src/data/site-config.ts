export type Locale = "es" | "en";

export interface PaymentMethodConfig {
  id: "cash_on_delivery" | "card_qr_delivery" | "bank_transfer" | "online_card_qr";
  confirmed: boolean;
  icon: "banknote" | "qr" | "landmark" | "credit-card";
}

export interface LegalLinkConfig {
  id: "terms" | "privacy" | "returns";
  href: string;
  confirmed: boolean;
}

export const SITE_CONFIG = {
  // Temporary brand identity until client supplies final name & logo
  brand: {
    name: "FERROTECNIA PY",
    isPlaceholder: true,
    shortMark: "FT",
    domainPlaceholder: "https://ferrotecnia-demo.py",
  },

  // Catalogue destination placeholder (replaceable with live store URL)
  catalogue: {
    baseUrl: "/catalogo",
    isPlaceholder: true,
  },

  // Location & delivery configuration (no invented fees or guarantees)
  location: {
    city: "Asunción",
    country: "Paraguay",
    addressConfirmed: false,
    addressPlaceholderEs: "Dirección comercial pendiente de confirmación — Asunción, Paraguay",
    addressPlaceholderEn: "Business address pending confirmation — Asunción, Paraguay",
    hoursConfirmed: false,
    hoursPlaceholderEs: "Horario de atención a confirmar por la empresa",
    hoursPlaceholderEn: "Business hours pending client confirmation",
  },

  // Contact & WhatsApp (WhatsApp CTA stays hidden until client provides real number)
  contact: {
    emailConfirmed: false,
    email: "contacto@empresa-pendiente.py",
    phoneConfirmed: false,
    phoneDisplay: null as string | null,
    whatsapp: {
      enabled: false,
      numberE164: null as string | null,
    },
    supportChannelsConfirmed: false,
  },

  // Configurable promotional banner (set enabled: false to hide; no fake discounts)
  promoBanner: {
    enabled: true,
    isConfigurableDemo: true,
    image: "/images/promo-warehouse.jpg",
    ctaHref: "/catalogo",
  },

  // Payment methods listed in PRD 4.8 — marked unconfirmed until launch approval
  paymentMethods: [
    { id: "cash_on_delivery", confirmed: false, icon: "banknote" },
    { id: "card_qr_delivery", confirmed: false, icon: "qr" },
    { id: "bank_transfer", confirmed: false, icon: "landmark" },
    { id: "online_card_qr", confirmed: false, icon: "credit-card" },
  ] satisfies PaymentMethodConfig[],

  // Social links — marked placeholder until client supplies official URLs
  socialLinks: [
    { id: "instagram", label: "Instagram", href: "/#contacto", confirmed: false },
    { id: "facebook", label: "Facebook", href: "/#contacto", confirmed: false },
  ],

  legalLinks: [
    { id: "terms", href: "/legal/terminos", confirmed: false },
    { id: "privacy", href: "/legal/privacidad", confirmed: false },
    { id: "returns", href: "/legal/devoluciones", confirmed: false },
  ] satisfies LegalLinkConfig[],

  analytics: {
    requireConsentForNonEssential: true,
  },
} as const;
