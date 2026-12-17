"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

export function HowItWorks() {
  const { t } = useLanguage();

  return (
    <section className="bg-navy-950 text-white py-16 sm:py-20 lg:py-24 border-b border-white/10 relative overflow-hidden">
      <div className="absolute inset-0 bg-industrial-grid pointer-events-none" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-widest text-industrial-400 font-semibold mb-2">
              {t.howItWorks.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
              {t.howItWorks.title}
            </h2>
            <p className="mt-3 text-base text-slate-300 leading-relaxed">
              {t.howItWorks.subtitle}
            </p>
          </div>
          <p className="text-xs text-slate-400 border-l-2 border-industrial-500 pl-3 max-w-xs">
            {t.howItWorks.disclaimer}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.howItWorks.steps.map((step, idx) => (
            <div
              key={step.number}
              className="relative bg-navy-900/90 border border-white/12 rounded-sm p-6 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-3xl sm:text-4xl font-extrabold text-industrial-400 tracking-tight">
                  {step.number}
                </span>
                <span className="text-xs font-mono uppercase tracking-widest text-slate-400">
                  {idx < 2 ? "→" : "✓"}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold tracking-wide text-white uppercase">
                  {step.number} — {step.label}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
