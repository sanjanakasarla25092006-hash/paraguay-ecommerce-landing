"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, AlertTriangle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const LEGAL_COPY = {
  terminos: {
    es: {
      title: "Términos y condiciones (Borrador MVP)",
      sections: [
        {
          heading: "1. Alcance del sitio informativo",
          body: "Esta página de aterrizaje presenta información general sobre categorías de productos, precios ilustrativos en guaraníes (PYG) y canales de consulta comercial en Paraguay.",
        },
        {
          heading: "2. Precios y disponibilidad",
          body: "Los productos marcados como muestra son demostrativos hasta que la empresa publique su catálogo oficial. Las condiciones definitivas de compra, facturación y entrega serán confirmadas antes de la operación comercial.",
        },
      ],
    },
    en: {
      title: "Terms and Conditions (MVP Draft)",
      sections: [
        {
          heading: "1. Scope of this informational website",
          body: "This landing page presents general product categories, illustrative pricing in Paraguayan Guaraníes (PYG), and commercial inquiry channels in Paraguay.",
        },
        {
          heading: "2. Pricing and availability",
          body: "Items marked as sample data are demonstrative until the business connects its approved catalogue. Final purchase, invoicing, and delivery terms will be confirmed prior to launch.",
        },
      ],
    },
  },
  privacidad: {
    es: {
      title: "Política de privacidad (Borrador MVP)",
      sections: [
        {
          heading: "1. Recopilación mínima de datos",
          body: "Este sitio MVP no solicita registro de cuentas ni recopila datos de tarjetas bancarias. Las métricas básicas de clics se activan únicamente si aceptás la analítica en el aviso correspondiente.",
        },
        {
          heading: "2. Consultas directas",
          body: "La información que envíes voluntariamente por correo electrónico o canales de atención habilitados se utiliza únicamente para responder tu consulta comercial.",
        },
      ],
    },
    en: {
      title: "Privacy Policy (MVP Draft)",
      sections: [
        {
          heading: "1. Minimal data collection",
          body: "This MVP website does not require user registration and never collects payment card details. Basic click analytics only run if you opt in via the consent notice.",
        },
        {
          heading: "2. Direct inquiries",
          body: "Information voluntarily shared via email or approved support channels is used solely to respond to your product or delivery inquiry.",
        },
      ],
    },
  },
  devoluciones: {
    es: {
      title: "Información de devoluciones y derechos del consumidor (Borrador MVP)",
      sections: [
        {
          heading: "1. Política en proceso de confirmación",
          body: "Las condiciones específicas de cambios, devoluciones y garantías por categoría serán confirmadas por la empresa conforme a la normativa vigente de defensa del consumidor en la República del Paraguay (Ley N.º 1334/98).",
        },
        {
          heading: "2. Canal de atención",
          body: "Ante cualquier consulta sobre garantías o devoluciones una vez operativo el catálogo oficial, podrás comunicarte a través de la sección de Contacto.",
        },
      ],
    },
    en: {
      title: "Returns & Consumer Rights Information (MVP Draft)",
      sections: [
        {
          heading: "1. Policy pending confirmation",
          body: "Specific return, exchange, and warranty terms by product line will be confirmed by the business in accordance with Paraguayan consumer protection law (Law No. 1334/98).",
        },
        {
          heading: "2. Support channel",
          body: "For questions regarding warranties or returns once the official catalogue launches, please reach out through the Contact section.",
        },
      ],
    },
  },
} as const;

export default function LegalPlaceholderPage() {
  const params = useParams<{ slug: string }>();
  const { locale, t } = useLanguage();
  const slug = params?.slug;

  const entry =
    slug === "terminos" || slug === "privacidad" || slug === "devoluciones"
      ? LEGAL_COPY[slug][locale]
      : LEGAL_COPY.terminos[locale];

  return (
    <div className="bg-surface-warm min-h-[70vh] py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-950 hover:text-industrial-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t.legalPage.backHome}</span>
        </Link>

        <article className="bg-white border border-border-subtle rounded-sm p-6 sm:p-10 space-y-6">
          <div className="space-y-3 border-b border-border-subtle pb-6">
            <span className="inline-flex items-center px-2.5 py-1 bg-surface-light border border-border-subtle text-charcoal-700 font-mono text-xs rounded-xs">
              {t.legalPage.draftBadge}
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-navy-950">{entry.title}</h1>
            <div className="flex items-start gap-2.5 bg-amber-50 border border-amber-200 p-3.5 rounded-sm text-xs text-amber-950">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{t.legalPage.reviewNotice}</span>
            </div>
          </div>

          <div className="space-y-6">
            {entry.sections.map((sec) => (
              <section key={sec.heading} className="space-y-2">
                <h2 className="text-lg font-bold text-navy-950">{sec.heading}</h2>
                <p className="text-sm sm:text-base text-charcoal-700 leading-relaxed">
                  {sec.body}
                </p>
              </section>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}
