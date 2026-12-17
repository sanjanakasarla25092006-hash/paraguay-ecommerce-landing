"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Info, Tag } from "lucide-react";
import { FEATURED_DEMO_PRODUCTS, formatPyg } from "@/data/products";
import { PRODUCT_CATEGORIES } from "@/data/categories";
import { SITE_CONFIG } from "@/data/site-config";
import { useLanguage } from "@/context/LanguageContext";
import { trackEvent } from "@/lib/analytics";

export function FeaturedProducts() {
  const { locale, t } = useLanguage();

  const categoryNameBySlug = new Map(
    PRODUCT_CATEGORIES.map((c) => [c.slug, c[locale].name])
  );

  return (
    <section
      id="productos"
      className="bg-surface-light py-16 sm:py-20 lg:py-24 border-b border-border-subtle"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-widest text-industrial-600 font-semibold mb-2">
              {t.products.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-navy-950">
              {t.products.title}
            </h2>
            <p className="mt-3 text-base text-charcoal-500 leading-relaxed">
              {t.products.subtitle}
            </p>
          </div>

          <Link
            href={SITE_CONFIG.catalogue.baseUrl}
            onClick={() =>
              trackEvent("cta_click", {
                label: t.products.browseFullCatalogueCta,
                destination: SITE_CONFIG.catalogue.baseUrl,
                section: "featured_products",
              })
            }
            className="inline-flex items-center gap-2 self-start lg:self-auto border border-navy-800 bg-white hover:bg-navy-950 hover:text-white text-navy-950 font-semibold text-sm px-5 py-3 rounded-sm transition-colors"
          >
            <span>{t.products.browseFullCatalogueCta}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Clear Demonstration Notice (per PRD 4.4) */}
        <div
          role="note"
          className="mb-10 flex items-start gap-3 bg-white border border-navy-700/20 border-l-4 border-l-industrial-500 p-4 rounded-sm shadow-2xs"
        >
          <Info className="w-5 h-5 text-industrial-600 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-sm">
            <p className="font-semibold text-navy-950">{t.products.demoNoticeTitle}</p>
            <p className="text-charcoal-500 mt-0.5">{t.products.demoNoticeBody}</p>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURED_DEMO_PRODUCTS.map((product) => {
            const copy = product[locale];
            const categoryLabel = categoryNameBySlug.get(product.categorySlug) ?? "";
            const hasDemoPromo =
              typeof product.demoPromoPricePyg === "number" &&
              product.demoPromoPricePyg < product.pricePyg;

            return (
              <article
                key={product.id}
                className="group bg-surface-card border border-border-subtle rounded-sm overflow-hidden flex flex-col transition-all duration-200 hover:border-navy-700 hover:shadow-md"
              >
                {/* Product Photograph */}
                <div className="relative aspect-square w-full bg-[#F5F6F8] border-b border-border-subtle overflow-hidden">
                  <Image
                    src={product.image}
                    alt={copy.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain p-4 transition-transform duration-300 group-hover:scale-[1.03]"
                  />

                  <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
                    <span className="bg-navy-950 text-white font-mono text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-xs">
                      {product.sku}
                    </span>
                    {hasDemoPromo && (
                      <span className="inline-flex items-center gap-1 bg-industrial-600 text-white font-mono text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-xs">
                        <Tag className="w-3 h-3" aria-hidden="true" />
                        {t.products.demoPromoBadge}
                      </span>
                    )}
                  </div>
                </div>

                {/* Product Body */}
                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-5">
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-charcoal-500 mb-1">
                      {categoryLabel}
                    </p>
                    <h3 className="text-lg font-bold text-navy-950 leading-snug">
                      {copy.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-charcoal-500">{copy.shortSpec}</p>
                    <p className="mt-3 text-xs text-charcoal-700 bg-surface-light inline-block px-2.5 py-1 rounded-xs border border-border-subtle">
                      <span className="font-semibold">{t.products.sellingUnitLabel}:</span>{" "}
                      {copy.sellingUnit}
                    </p>
                  </div>

                  {/* PYG Price + CTA */}
                  <div className="pt-4 border-t border-border-subtle space-y-4">
                    <div>
                      {hasDemoPromo && product.demoPromoPricePyg !== null ? (
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2 text-xs text-charcoal-500">
                            <span>{t.products.regularPriceLabel}:</span>
                            <span className="line-through font-mono">
                              {formatPyg(product.pricePyg)}
                            </span>
                          </div>
                          <div className="flex items-baseline gap-2 flex-wrap">
                            <span className="text-2xl font-extrabold font-mono tracking-tight text-industrial-600 tabular-nums">
                              {formatPyg(product.demoPromoPricePyg)}
                            </span>
                            <span className="text-xs font-mono text-charcoal-500">PYG</span>
                            {product.ivaIncluded && (
                              <span className="text-xs font-medium text-navy-800 bg-navy-900/5 px-2 py-0.5 rounded-xs">
                                {t.products.ivaIncluded}
                              </span>
                            )}
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-baseline gap-2 flex-wrap">
                          <span className="text-2xl font-extrabold font-mono tracking-tight text-navy-950 tabular-nums">
                            {formatPyg(product.pricePyg)}
                          </span>
                          <span className="text-xs font-mono text-charcoal-500">PYG</span>
                          {product.ivaIncluded && (
                            <span className="text-xs font-medium text-navy-800 bg-navy-900/5 px-2 py-0.5 rounded-xs">
                              {t.products.ivaIncluded}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <Link
                      href={product.href}
                      onClick={() =>
                        trackEvent("product_click", {
                          productSku: product.sku,
                          category: product.categorySlug,
                          destination: product.href,
                          section: "featured_products",
                        })
                      }
                      className="flex w-full items-center justify-center gap-2 bg-navy-950 hover:bg-industrial-500 text-white font-semibold text-sm px-4 py-3 rounded-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-industrial-500"
                    >
                      <span>{t.products.viewProductCta}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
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
