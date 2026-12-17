"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Layers, ShieldCheck, MapPin, Tag } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { trackEvent } from "@/lib/analytics";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="inicio"
      className="relative bg-navy-950 text-white overflow-hidden border-b border-white/10"
    >
      {/* Subtle architectural blueprint grid */}
      <div className="absolute inset-0 bg-industrial-grid pointer-events-none" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900/95 to-charcoal-900/90 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-6 animate-hero-in">
            <div className="inline-flex items-center gap-2 border border-white/15 bg-white/5 px-3 py-1.5 rounded-sm text-xs font-mono uppercase tracking-wider text-slate-200">
              <span className="h-2 w-2 rounded-full bg-industrial-400" aria-hidden="true" />
              <span>{t.hero.eyebrow}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] xl:text-5xl font-extrabold tracking-tight leading-[1.12] text-white">
              {t.hero.headline}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              {t.hero.subtitle}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <a
                href="#productos"
                onClick={() =>
                  trackEvent("cta_click", {
                    label: t.hero.primaryCta,
                    destination: "#productos",
                    section: "hero",
                  })
                }
                className="inline-flex items-center justify-center gap-2 bg-industrial-500 hover:bg-industrial-600 text-white font-semibold text-base px-6 py-3.5 rounded-sm transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#categorias"
                onClick={() =>
                  trackEvent("cta_click", {
                    label: t.hero.secondaryCta,
                    destination: "#categorias",
                    section: "hero",
                  })
                }
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white border border-white/20 font-semibold text-base px-6 py-3.5 rounded-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-industrial-400"
              >
                <Layers className="w-4 h-4 text-industrial-400" aria-hidden="true" />
                <span>{t.hero.secondaryCta}</span>
              </a>
            </div>

            {/* Compact Factual Trust Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/10">
              {t.hero.trustPoints.map((point, index) => {
                const Icon = index === 0 ? Tag : index === 1 ? MapPin : ShieldCheck;
                return (
                  <div key={point.label} className="flex items-start gap-2.5">
                    <Icon
                      className="w-4 h-4 text-industrial-400 mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold text-white">{point.label}</p>
                      <p className="text-xs text-slate-400">{point.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Photography Composition */}
          <div className="lg:col-span-6 animate-hero-in-delay">
            <div className="relative rounded-sm overflow-hidden border border-white/15 bg-navy-900 shadow-2xl">
              <div className="relative aspect-[16/10] sm:aspect-[16/11] w-full">
                <Image
                  src="/images/hero-tools.jpg"
                  alt={t.hero.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent pointer-events-none"
                  aria-hidden="true"
                />
              </div>

              {/* Clean architectural spec bar at bottom of hero image */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3.5 bg-navy-900/95 border-t border-white/10 text-xs">
                <div className="flex items-center gap-2 text-slate-200 font-medium">
                  <span className="inline-block h-2 w-2 bg-industrial-500 rounded-xs" aria-hidden="true" />
                  <span>PYG · Guaraníes</span>
                </div>
                <Link
                  href="/catalogo"
                  onClick={() =>
                    trackEvent("cta_click", {
                      label: "hero_image_catalogue_link",
                      destination: "/catalogo",
                      section: "hero",
                    })
                  }
                  className="font-mono text-industrial-400 hover:text-industrial-300 font-semibold inline-flex items-center gap-1 transition-colors"
                >
                  <span>{t.nav.buyNow}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
