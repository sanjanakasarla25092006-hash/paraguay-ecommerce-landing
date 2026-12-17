"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/data/categories";
import { useLanguage } from "@/context/LanguageContext";
import { trackEvent } from "@/lib/analytics";

export function CategorySection() {
  const { locale, t } = useLanguage();

  return (
    <section
      id="categorias"
      className="bg-surface-warm py-16 sm:py-20 lg:py-24 border-b border-border-subtle"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-widest text-industrial-600 font-semibold mb-2">
              {t.categories.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-navy-950">
              {t.categories.title}
            </h2>
            <p className="mt-3 text-base text-charcoal-500 leading-relaxed">
              {t.categories.subtitle}
            </p>
          </div>
          <p className="text-xs text-charcoal-500 font-mono border-l-2 border-industrial-500 pl-3 max-w-xs">
            {t.categories.catalogueNote}
          </p>
        </div>

        {/* 7 Categories Grid — balanced architectural layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
          {PRODUCT_CATEGORIES.map((cat) => {
            const content = cat[locale];
            return (
              <article
                key={cat.id}
                className="group bg-surface-card border border-border-subtle rounded-sm overflow-hidden flex flex-col transition-all duration-200 hover:border-navy-700 hover:shadow-md"
              >
                <div className="relative aspect-[4/3] w-full bg-surface-light overflow-hidden border-b border-border-subtle">
                  <Image
                    src={cat.image}
                    alt={content.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-2.5 left-2.5 bg-navy-950/90 text-white font-mono text-[11px] font-semibold px-2 py-0.5 rounded-xs">
                    {cat.code}
                  </span>
                </div>

                <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-bold text-navy-950 group-hover:text-industrial-600 transition-colors">
                      {content.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-charcoal-500 leading-relaxed">
                      {content.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-border-subtle/70">
                    <Link
                      href={cat.href}
                      onClick={() =>
                        trackEvent("category_click", {
                          category: cat.slug,
                          destination: cat.href,
                          section: "categories",
                        })
                      }
                      className="inline-flex items-center justify-between w-full text-sm font-semibold text-navy-900 hover:text-industrial-600 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-industrial-500 rounded-xs py-1"
                    >
                      <span>{t.categories.cta}</span>
                      <ArrowRight
                        className="w-4 h-4 text-industrial-600 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
