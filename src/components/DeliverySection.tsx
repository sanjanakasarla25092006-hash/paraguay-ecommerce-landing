"use client";

import React from "react";
import { MapPin, Truck, AlertCircle, MessageSquare, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";
import { useLanguage } from "@/context/LanguageContext";
import { trackEvent } from "@/lib/analytics";

export function DeliverySection() {
  const { t } = useLanguage();
  const hasWhatsapp =
    SITE_CONFIG.contact.whatsapp.enabled && Boolean(SITE_CONFIG.contact.whatsapp.numberE164);

  return (
    <section
      id="entregas"
      className="bg-surface-warm py-16 sm:py-20 lg:py-24 border-b border-border-subtle"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Narrative */}
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-mono uppercase tracking-widest text-industrial-600 font-semibold">
              {t.delivery.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-navy-950">
              {t.delivery.title}
            </h2>
            <p className="text-base text-charcoal-500 leading-relaxed">
              {t.delivery.subtitle}
            </p>

            <div className="inline-flex items-center gap-2 bg-navy-950 text-white px-3.5 py-2 rounded-sm text-xs font-mono font-semibold">
              <MapPin className="w-4 h-4 text-industrial-400" aria-hidden="true" />
              <span>{t.delivery.locationBadge}</span>
            </div>

            <div className="pt-3 flex flex-wrap items-center gap-3">
              <a
                href="#contacto"
                onClick={() =>
                  trackEvent("delivery_inquiry_click", {
                    label: t.delivery.cta,
                    destination: "#contacto",
                    section: "delivery",
                  })
                }
                className="inline-flex items-center gap-2 bg-industrial-500 hover:bg-industrial-600 text-white font-semibold text-sm px-6 py-3.5 rounded-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-950"
              >
                <span>{t.delivery.cta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              {hasWhatsapp && SITE_CONFIG.contact.whatsapp.numberE164 && (
                <a
                  href={`https://wa.me/${SITE_CONFIG.contact.whatsapp.numberE164.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-navy-950 hover:bg-navy-800 text-white font-semibold text-sm px-5 py-3.5 rounded-sm transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-industrial-400" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              )}
            </div>

            {!hasWhatsapp && (
              <p className="text-xs text-charcoal-500 leading-relaxed">
                {t.delivery.whatsappPendingNote}
              </p>
            )}
          </div>

          {/* Right Coverage Card */}
          <div className="lg:col-span-6">
            <div className="bg-surface-card border border-border-subtle rounded-sm p-6 sm:p-8 shadow-2xs space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-border-subtle">
                <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-navy-950 text-industrial-400">
                  <Truck className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-navy-950">
                    {t.delivery.coverageTitle}
                  </h3>
                  <p className="text-xs font-mono text-charcoal-500">
                    Asunción · Paraguay
                  </p>
                </div>
              </div>

              <ul className="space-y-3.5">
                {t.delivery.coverageItems.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-charcoal-700">
                    <span
                      className="mt-1.5 h-2 w-2 rounded-xs bg-industrial-500 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex items-start gap-2.5 bg-surface-light border border-border-subtle p-3.5 rounded-sm text-xs text-charcoal-700">
                <AlertCircle
                  className="w-4 h-4 text-industrial-600 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{t.delivery.pendingNotice}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
