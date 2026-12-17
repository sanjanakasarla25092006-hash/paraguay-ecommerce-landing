"use client";

import React from "react";
import Link from "next/link";
import { Mail, MapPin, Clock, ArrowRight, MessageSquare } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";
import { useLanguage } from "@/context/LanguageContext";
import { trackEvent } from "@/lib/analytics";

export function ContactSection() {
  const { locale, t } = useLanguage();
  const address =
    locale === "es"
      ? SITE_CONFIG.location.addressPlaceholderEs
      : SITE_CONFIG.location.addressPlaceholderEn;
  const hours =
    locale === "es"
      ? SITE_CONFIG.location.hoursPlaceholderEs
      : SITE_CONFIG.location.hoursPlaceholderEn;

  const hasWhatsapp =
    SITE_CONFIG.contact.whatsapp.enabled && Boolean(SITE_CONFIG.contact.whatsapp.numberE164);

  return (
    <section
      id="contacto"
      className="bg-surface-light py-16 sm:py-20 border-b border-border-subtle"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="bg-surface-card border border-border-subtle rounded-sm p-6 sm:p-10 lg:p-12 shadow-2xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-mono uppercase tracking-widest text-industrial-600 font-semibold">
                {t.contact.eyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-navy-950">
                {t.contact.title}
              </h2>
              <p className="text-base text-charcoal-500 leading-relaxed">
                {t.contact.subtitle}
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
                    locale === "es"
                      ? "Consulta de catálogo / entrega — Asunción"
                      : "Catalogue / delivery inquiry — Asunción"
                  )}`}
                  onClick={() =>
                    trackEvent("cta_click", {
                      label: t.contact.emailCta,
                      destination: "mailto",
                      section: "contact",
                    })
                  }
                  className="inline-flex items-center gap-2 bg-navy-950 hover:bg-industrial-500 text-white font-semibold text-sm px-5 py-3 rounded-sm transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>{t.contact.emailCta}</span>
                </a>

                <Link
                  href={SITE_CONFIG.catalogue.baseUrl}
                  onClick={() =>
                    trackEvent("cta_click", {
                      label: t.contact.openCatalogueCta,
                      destination: SITE_CONFIG.catalogue.baseUrl,
                      section: "contact",
                    })
                  }
                  className="inline-flex items-center gap-2 border border-navy-800 hover:bg-surface-light text-navy-950 font-semibold text-sm px-5 py-3 rounded-sm transition-colors"
                >
                  <span>{t.contact.openCatalogueCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="grid grid-cols-1 gap-4">
                <div className="flex items-start gap-3 p-4 bg-surface-light border border-border-subtle rounded-sm">
                  <MapPin className="w-5 h-5 text-industrial-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-charcoal-500">
                      {t.contact.addressLabel}
                    </p>
                    <p className="text-sm font-semibold text-navy-950 mt-0.5">{address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-surface-light border border-border-subtle rounded-sm">
                  <Mail className="w-5 h-5 text-industrial-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-charcoal-500">
                      {t.contact.channelLabel}
                    </p>
                    <p className="text-sm font-mono font-semibold text-navy-950 mt-0.5">
                      {SITE_CONFIG.contact.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-surface-light border border-border-subtle rounded-sm">
                  <Clock className="w-5 h-5 text-industrial-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-charcoal-500">
                      {t.contact.hoursLabel}
                    </p>
                    <p className="text-sm font-semibold text-navy-950 mt-0.5">{hours}</p>
                  </div>
                </div>
              </div>

              {hasWhatsapp ? (
                <a
                  href={`https://wa.me/${SITE_CONFIG.contact.whatsapp.numberE164?.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-industrial-600 hover:underline"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp: {SITE_CONFIG.contact.whatsapp.numberE164}</span>
                </a>
              ) : (
                <p className="text-xs text-charcoal-500 leading-relaxed">
                  {t.contact.whatsappNote}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
