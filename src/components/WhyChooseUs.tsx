"use client";

import React from "react";
import { CheckSquare, Tag, Truck, Compass } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const BENEFIT_ICONS = [CheckSquare, Tag, Truck, Compass];

export function WhyChooseUs() {
  const { t } = useLanguage();

  return (
    <section className="bg-surface-warm py-16 sm:py-20 lg:py-24 border-b border-border-subtle">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-mono uppercase tracking-widest text-industrial-600 font-semibold mb-2">
            {t.whyChooseUs.eyebrow}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-navy-950">
            {t.whyChooseUs.title}
          </h2>
          <p className="mt-3 text-base text-charcoal-500 leading-relaxed">
            {t.whyChooseUs.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.whyChooseUs.items.map((item, idx) => {
            const Icon = BENEFIT_ICONS[idx % BENEFIT_ICONS.length];
            return (
              <div
                key={item.title}
                className="bg-surface-card border border-border-subtle rounded-sm p-6 flex flex-col gap-4 hover:border-navy-700 transition-colors"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-navy-950 text-industrial-400">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-navy-950 leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-charcoal-500 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
