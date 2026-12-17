"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";
import { useLanguage } from "@/context/LanguageContext";
import { trackEvent } from "@/lib/analytics";

export function PromoBanner() {
  const { t } = useLanguage();

  if (!SITE_CONFIG.promoBanner.enabled) {
    return null;
  }

  return (
    <section
      aria-label={t.promo.eyebrow}
      className="bg-surface-warm py-12 sm:py-16 border-b border-border-subtle"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative bg-navy-950 text-white rounded-sm overflow-hidden border border-navy-800 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Copy Side */}
            <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-center space-y-5 relative z-10">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center px-2.5 py-1 bg-industrial-500 text-white font-mono text-[11px] font-semibold uppercase tracking-wider rounded-xs">
                  {t.promo.eyebrow}
                </span>
                {SITE_CONFIG.promoBanner.isConfigurableDemo && (
                  <span className="text-[11px] font-mono text-slate-300 border border-white/15 px-2.5 py-1 rounded-xs">
                    {t.promo.demoBadge}
                  </span>
                )}
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-snug">
                {t.promo.title}
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                {t.promo.body}
              </p>

              <div className="pt-2">
                <Link
                  href={SITE_CONFIG.promoBanner.ctaHref}
                  onClick={() =>
                    trackEvent("promo_click", {
                      label: t.promo.cta,
                      destination: SITE_CONFIG.promoBanner.ctaHref,
                      section: "promo_banner",
                    })
                  }
                  className="inline-flex items-center gap-2 bg-white hover:bg-industrial-500 text-navy-950 hover:text-white font-semibold text-sm px-6 py-3.5 rounded-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-industrial-400"
                >
                  <span>{t.promo.cta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Warehouse Image Side */}
            <div className="lg:col-span-5 relative min-h-[220px] sm:min-h-[260px] lg:min-h-full border-t lg:border-t-0 lg:border-l border-white/10">
              <Image
                src={SITE_CONFIG.promoBanner.image}
                alt={t.promo.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-r from-navy-950/60 via-transparent to-transparent hidden lg:block pointer-events-none"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
