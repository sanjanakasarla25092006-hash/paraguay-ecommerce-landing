"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, Globe } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";
import { useLanguage } from "@/context/LanguageContext";
import { trackEvent } from "@/lib/analytics";

export function Header() {
  const { locale, setLocale, t } = useLanguage();
  const pathname = usePathname();
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const isHome = pathname === "/";
  const mobileOpen = mobileOpenPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { label: t.nav.inicio, href: isHome ? "#inicio" : "/#inicio" },
    { label: t.nav.categorias, href: isHome ? "#categorias" : "/#categorias" },
    { label: t.nav.productos, href: isHome ? "#productos" : "/#productos" },
    { label: t.nav.entregas, href: isHome ? "#entregas" : "/#entregas" },
    { label: t.nav.contacto, href: isHome ? "#contacto" : "/#contacto" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? "bg-navy-950/95 backdrop-blur-md border-b border-white/10 shadow-sm"
          : "bg-navy-950 border-b border-white/10"
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-industrial-500 focus:text-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:rounded"
      >
        {t.nav.skipToContent}
      </a>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-18 items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            href={isHome ? "#inicio" : "/"}
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-industrial-400 rounded-sm"
            aria-label={SITE_CONFIG.brand.name}
          >
            <div className="flex h-9 w-9 items-center justify-center bg-industrial-500 text-white font-mono text-sm font-bold tracking-tight rounded-sm shadow-xs group-hover:bg-industrial-400 transition-colors">
              {SITE_CONFIG.brand.shortMark}
            </div>
            <div className="flex flex-col leading-none">
              <div className="flex items-center gap-2">
                <span className="text-white font-bold tracking-tight text-base sm:text-lg">
                  {SITE_CONFIG.brand.name}
                </span>
                {SITE_CONFIG.brand.isPlaceholder && (
                  <span className="hidden xl:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono uppercase tracking-wider bg-white/10 text-slate-300 rounded-xs border border-white/10">
                    {t.brand.placeholderBadge}
                  </span>
                )}
              </div>
              <span className="text-[11px] text-slate-400 hidden sm:block mt-0.5">
                Asunción · Paraguay
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-slate-200 hover:text-white transition-colors py-1 border-b-2 border-transparent hover:border-industrial-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-industrial-400 rounded-xs"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions: Language Switcher + Buy Now CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <div
              role="group"
              aria-label={t.nav.languageLabel}
              className="inline-flex items-center rounded-sm border border-white/15 bg-navy-900 p-0.5"
            >
              <Globe className="w-3.5 h-3.5 text-slate-400 ml-2 mr-1" aria-hidden="true" />
              <button
                type="button"
                onClick={() => setLocale("es")}
                aria-pressed={locale === "es"}
                className={`px-2.5 py-1 text-xs font-mono font-semibold rounded-xs transition-colors cursor-pointer ${
                  locale === "es"
                    ? "bg-white text-navy-950"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLocale("en")}
                aria-pressed={locale === "en"}
                className={`px-2.5 py-1 text-xs font-mono font-semibold rounded-xs transition-colors cursor-pointer ${
                  locale === "en"
                    ? "bg-white text-navy-950"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                EN
              </button>
            </div>

            <Link
              href={SITE_CONFIG.catalogue.baseUrl}
              onClick={() =>
                trackEvent("cta_click", {
                  label: t.nav.buyNow,
                  destination: SITE_CONFIG.catalogue.baseUrl,
                  section: "header",
                })
              }
              className="inline-flex items-center gap-1.5 bg-industrial-500 hover:bg-industrial-600 text-white text-sm font-semibold px-4 py-2.5 rounded-sm transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>{t.nav.buyNow}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <div
              role="group"
              aria-label={t.nav.languageLabel}
              className="inline-flex items-center rounded-sm border border-white/15 bg-navy-900 p-0.5"
            >
              <button
                type="button"
                onClick={() => setLocale("es")}
                aria-pressed={locale === "es"}
                className={`px-2 py-1 text-xs font-mono font-semibold rounded-xs ${
                  locale === "es" ? "bg-white text-navy-950" : "text-slate-300"
                }`}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLocale("en")}
                aria-pressed={locale === "en"}
                className={`px-2 py-1 text-xs font-mono font-semibold rounded-xs ${
                  locale === "en" ? "bg-white text-navy-950" : "text-slate-300"
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpenPath((prev) => (prev === pathname ? null : pathname))}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="inline-flex items-center justify-center p-2.5 rounded-sm text-slate-200 hover:text-white hover:bg-white/10 border border-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-industrial-400"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-navy-900 border-t border-white/10 px-4 py-5 space-y-4"
        >
          <nav aria-label="Mobile" className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpenPath(null)}
                className="px-3 py-3 text-base font-medium text-slate-100 hover:bg-white/5 hover:text-white rounded-sm border-l-2 border-transparent hover:border-industrial-400 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="pt-2 border-t border-white/10">
            <Link
              href={SITE_CONFIG.catalogue.baseUrl}
              onClick={() => {
                setMobileOpenPath(null);
                trackEvent("cta_click", {
                  label: t.nav.buyNow,
                  destination: SITE_CONFIG.catalogue.baseUrl,
                  section: "mobile_header",
                });
              }}
              className="flex w-full items-center justify-center gap-2 bg-industrial-500 hover:bg-industrial-600 text-white text-base font-semibold px-4 py-3 rounded-sm transition-colors"
            >
              <span>{t.nav.buyNow}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
