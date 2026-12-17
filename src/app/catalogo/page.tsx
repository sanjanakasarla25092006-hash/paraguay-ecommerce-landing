"use client";

import React, { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, Info, Tag, ArrowRight } from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/data/categories";
import { FEATURED_DEMO_PRODUCTS, formatPyg } from "@/data/products";
import { useLanguage } from "@/context/LanguageContext";
import { trackEvent } from "@/lib/analytics";

function CatalogueContent() {
  const { locale, t } = useLanguage();
  const searchParams = useSearchParams();
  const selectedCategory = searchParams.get("categoria");
  const selectedProductSlug = searchParams.get("producto");

  const categoryMap = new Map(
    PRODUCT_CATEGORIES.map((c) => [c.slug, c[locale].name])
  );

  const highlightedProduct = selectedProductSlug
    ? FEATURED_DEMO_PRODUCTS.find((p) => p.slug === selectedProductSlug) ?? null
    : null;

  const filteredProducts = selectedCategory
    ? FEATURED_DEMO_PRODUCTS.filter((p) => p.categorySlug === selectedCategory)
    : FEATURED_DEMO_PRODUCTS;

  return (
    <div className="bg-surface-warm min-h-[75vh] py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Breadcrumb + Back */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <nav aria-label="Breadcrumb" className="text-xs font-mono text-charcoal-500 flex items-center gap-2">
            <Link href="/" className="hover:text-navy-950 underline-offset-2 hover:underline">
              {t.cataloguePage.breadcrumbHome}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-navy-950 font-semibold">{t.cataloguePage.breadcrumbCatalogue}</span>
          </nav>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-950 hover:text-industrial-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{t.cataloguePage.backToLanding}</span>
          </Link>
        </div>

        {/* Page Heading */}
        <div className="bg-navy-950 text-white rounded-sm p-6 sm:p-10 border border-navy-800">
          <p className="text-xs font-mono uppercase tracking-widest text-industrial-400 font-semibold mb-2">
            {t.cataloguePage.eyebrow}
          </p>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
            {t.cataloguePage.title}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            {t.cataloguePage.subtitle}
          </p>
        </div>

        {/* Highlighted Product Panel if navigated via "Ver producto" */}
        {highlightedProduct && (
          <div className="bg-white border-2 border-industrial-500 rounded-sm p-6 sm:p-8 shadow-sm">
            <p className="text-xs font-mono uppercase tracking-widest text-industrial-600 font-semibold mb-4">
              {t.cataloguePage.productHighlightTitle} · {highlightedProduct.sku}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-4 relative aspect-square bg-[#F5F6F8] border border-border-subtle rounded-sm overflow-hidden">
                <Image
                  src={highlightedProduct.image}
                  alt={highlightedProduct[locale].alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-contain p-4"
                />
              </div>
              <div className="md:col-span-8 space-y-4">
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-charcoal-500">
                    {categoryMap.get(highlightedProduct.categorySlug)}
                  </p>
                  <h2 className="text-2xl font-bold text-navy-950 mt-1">
                    {highlightedProduct[locale].name}
                  </h2>
                  <p className="mt-2 text-sm text-charcoal-700">
                    {highlightedProduct[locale].shortSpec}
                  </p>
                  <p className="mt-3 inline-block text-xs bg-surface-light border border-border-subtle px-3 py-1 rounded-xs">
                    <span className="font-semibold">{t.products.sellingUnitLabel}:</span>{" "}
                    {highlightedProduct[locale].sellingUnit}
                  </p>
                </div>

                <div className="pt-3 border-t border-border-subtle flex flex-wrap items-baseline gap-3">
                  <span className="text-3xl font-extrabold font-mono text-navy-950 tabular-nums">
                    {formatPyg(
                      highlightedProduct.demoPromoPricePyg ?? highlightedProduct.pricePyg
                    )}
                  </span>
                  <span className="text-xs font-mono text-charcoal-500">PYG</span>
                  {highlightedProduct.ivaIncluded && (
                    <span className="text-xs font-medium bg-navy-900/5 text-navy-800 px-2 py-0.5 rounded-xs">
                      {t.products.ivaIncluded}
                    </span>
                  )}
                </div>

                <p className="text-xs text-charcoal-500">{t.cataloguePage.inquiryNote}</p>

                <div className="pt-1 flex flex-wrap gap-3">
                  <Link
                    href="/#contacto"
                    onClick={() =>
                      trackEvent("cta_click", {
                        label: t.cataloguePage.contactCta,
                        productSku: highlightedProduct.sku,
                        section: "catalogue_highlight",
                      })
                    }
                    className="inline-flex items-center gap-2 bg-industrial-500 hover:bg-industrial-600 text-white font-semibold text-sm px-5 py-3 rounded-sm transition-colors"
                  >
                    <span>{t.cataloguePage.contactCta}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2" role="navigation" aria-label={t.categories.title}>
          <Link
            href="/catalogo"
            className={`px-3.5 py-2 text-xs font-semibold rounded-sm border transition-colors ${
              !selectedCategory
                ? "bg-navy-950 text-white border-navy-950"
                : "bg-white text-charcoal-700 border-border-subtle hover:border-navy-700"
            }`}
          >
            {t.cataloguePage.filterAll}
          </Link>
          {PRODUCT_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.slug;
            return (
              <Link
                key={cat.id}
                href={`/catalogo?categoria=${cat.slug}`}
                className={`px-3.5 py-2 text-xs font-semibold rounded-sm border transition-colors ${
                  active
                    ? "bg-navy-950 text-white border-navy-950"
                    : "bg-white text-charcoal-700 border-border-subtle hover:border-navy-700"
                }`}
              >
                {cat[locale].name}
              </Link>
            );
          })}
        </div>

        {/* Sample Notice */}
        <div className="flex items-start gap-3 bg-white border border-border-subtle border-l-4 border-l-industrial-500 p-4 rounded-sm text-sm">
          <Info className="w-5 h-5 text-industrial-600 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-semibold text-navy-950">{t.products.demoNoticeTitle}</p>
            <p className="text-charcoal-500 mt-0.5">{t.products.demoNoticeBody}</p>
          </div>
        </div>

        {/* Count */}
        <p className="text-xs font-mono text-charcoal-500">
          {t.cataloguePage.showingPrefix} {filteredProducts.length} {t.cataloguePage.productsWord}
          {selectedCategory ? ` · ${categoryMap.get(selectedCategory) ?? selectedCategory}` : ""}
        </p>

        {/* Filtered Products or Category Placeholder State */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => {
              const copy = product[locale];
              const hasDemoPromo =
                typeof product.demoPromoPricePyg === "number" &&
                product.demoPromoPricePyg < product.pricePyg;

              return (
                <article
                  key={product.id}
                  className="bg-white border border-border-subtle rounded-sm overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-square bg-[#F5F6F8] border-b border-border-subtle">
                    <Image
                      src={product.image}
                      alt={copy.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-contain p-4"
                    />
                    <div className="absolute top-3 left-3 flex gap-1.5">
                      <span className="bg-navy-950 text-white font-mono text-[10px] font-semibold px-2 py-0.5 rounded-xs">
                        {product.sku}
                      </span>
                      {hasDemoPromo && (
                        <span className="inline-flex items-center gap-1 bg-industrial-600 text-white font-mono text-[10px] font-semibold px-2 py-0.5 rounded-xs">
                          <Tag className="w-3 h-3" aria-hidden="true" />
                          {t.products.demoPromoBadge}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <p className="text-xs font-mono uppercase text-charcoal-500">
                        {categoryMap.get(product.categorySlug)}
                      </p>
                      <h2 className="text-lg font-bold text-navy-950 mt-1">{copy.name}</h2>
                      <p className="text-sm text-charcoal-500 mt-1">{copy.shortSpec}</p>
                      <p className="mt-2 text-xs text-charcoal-700">
                        <span className="font-semibold">{t.products.sellingUnitLabel}:</span>{" "}
                        {copy.sellingUnit}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-border-subtle space-y-3">
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <span className="text-xl font-extrabold font-mono text-navy-950 tabular-nums">
                          {formatPyg(product.demoPromoPricePyg ?? product.pricePyg)}
                        </span>
                        <span className="text-xs font-mono text-charcoal-500">PYG</span>
                        {product.ivaIncluded && (
                          <span className="text-xs font-medium bg-navy-900/5 text-navy-800 px-2 py-0.5 rounded-xs">
                            {t.products.ivaIncluded}
                          </span>
                        )}
                      </div>
                      <Link
                        href={product.href}
                        className="flex w-full items-center justify-center gap-2 bg-navy-950 hover:bg-industrial-500 text-white font-semibold text-sm px-4 py-2.5 rounded-sm transition-colors"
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
        ) : (
          <div className="bg-white border border-border-subtle rounded-sm p-8 text-center space-y-4">
            <p className="text-base font-semibold text-navy-950">
              {locale === "es"
                ? "Esta categoría aún no tiene artículos de muestra cargados en el MVP."
                : "This category does not have sample products loaded yet in the MVP."}
            </p>
            <p className="text-sm text-charcoal-500 max-w-lg mx-auto">
              {t.cataloguePage.inquiryNote}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                href="/catalogo"
                className="bg-navy-950 hover:bg-industrial-500 text-white text-sm font-semibold px-5 py-2.5 rounded-sm transition-colors"
              >
                {t.cataloguePage.clearFilter}
              </Link>
              <Link
                href="/#contacto"
                className="border border-navy-800 text-navy-950 text-sm font-semibold px-5 py-2.5 rounded-sm hover:bg-surface-light transition-colors"
              >
                {t.cataloguePage.contactCta}
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function CataloguePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-sm font-mono text-charcoal-500">
          Cargando catálogo...
        </div>
      }
    >
      <CatalogueContent />
    </Suspense>
  );
}
