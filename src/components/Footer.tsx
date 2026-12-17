"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, MapPin, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";
import { PRODUCT_CATEGORIES } from "@/data/categories";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { locale, setLocale, t } = useLanguage();
  const pathname = usePathname();
  const isHome = pathname === "/";

  const address =
    locale === "es"
      ? SITE_CONFIG.location.addressPlaceholderEs
      : SITE_CONFIG.location.addressPlaceholderEn;

  const navLinks = [
    { label: t.nav.inicio, href: isHome ? "#inicio" : "/#inicio" },
    { label: t.nav.categorias, href: isHome ? "#categorias" : "/#categorias" },
    { label: t.nav.productos, href: isHome ? "#productos" : "/#productos" },
    { label: t.nav.entregas, href: isHome ? "#entregas" : "/#entregas" },
    { label: t.nav.contacto, href: isHome ? "#contacto" : "/#contacto" },
  ];

  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center bg-industrial-500 text-white font-mono text-sm font-bold rounded-sm">
                {SITE_CONFIG.brand.shortMark}
              </div>
              <div>
                <p className="text-white font-bold text-base tracking-tight">
                  {SITE_CONFIG.brand.name}
                </p>
                <p className="text-xs text-slate-400">{t.brand.tagline}</p>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {t.footer.description}
            </p>

            {/* Footer Language Switcher */}
            <div className="pt-2">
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
                  className={`px-2.5 py-1 text-xs font-mono font-semibold rounded-xs cursor-pointer ${
                    locale === "es" ? "bg-white text-navy-950" : "text-slate-300 hover:text-white"
                  }`}
                >
                  ES (PY)
                </button>
                <button
                  type="button"
                  onClick={() => setLocale("en")}
                  aria-pressed={locale === "en"}
                  className={`px-2.5 py-1 text-xs font-mono font-semibold rounded-xs cursor-pointer ${
                    locale === "en" ? "bg-white text-navy-950" : "text-slate-300 hover:text-white"
                  }`}
                >
                  EN
                </button>
              </div>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-widest text-white font-semibold">
              {t.footer.navHeading}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-widest text-white font-semibold">
              {t.footer.categoriesHeading}
            </h3>
            <ul className="space-y-2 text-sm">
              {PRODUCT_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={cat.href}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {cat[locale].name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Contact */}
          <div className="lg:col-span-3 space-y-5">
            <div className="space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-widest text-white font-semibold">
                {t.footer.contactHeading}
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-industrial-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{address}</span>
                </li>
                <li className="flex items-start gap-2">
                  <Mail className="w-4 h-4 text-industrial-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="font-mono text-xs">{SITE_CONFIG.contact.email}</span>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-xs font-mono uppercase tracking-widest text-white font-semibold">
                {t.footer.legalHeading}
              </h3>
              <ul className="space-y-2 text-sm">
                {SITE_CONFIG.legalLinks.map((link) => (
                  <li key={link.id}>
                    <Link
                      href={link.href}
                      className="text-slate-400 hover:text-white transition-colors"
                    >
                      {t.footer.legal[link.id]}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-slate-500">{t.footer.legalPendingNote}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {t.footer.copyright}</p>
          <div className="flex items-center gap-4">
            {SITE_CONFIG.socialLinks.map((soc) => (
              <Link
                key={soc.id}
                href={soc.href}
                className="text-slate-400 hover:text-white transition-colors"
              >
                {soc.label} {!soc.confirmed && "(pend.)"}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
