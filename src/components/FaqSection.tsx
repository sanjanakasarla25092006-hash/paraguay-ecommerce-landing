"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { trackEvent } from "@/lib/analytics";

export function FaqSection() {
  const { t } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(t.faq.items[0]?.id ?? null);

  const handleToggle = (id: string) => {
    setOpenId((prev) => {
      const next = prev === id ? null : id;
      trackEvent("faq_toggle", { label: id, section: "faq" });
      return next;
    });
  };

  return (
    <section
      id="preguntas"
      className="bg-surface-warm py-16 sm:py-20 lg:py-24 border-b border-border-subtle"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 sm:mb-12">
          <p className="text-xs font-mono uppercase tracking-widest text-industrial-600 font-semibold mb-2">
            {t.faq.eyebrow}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-navy-950">
            {t.faq.title}
          </h2>
          <p className="mt-3 text-base text-charcoal-500 leading-relaxed">
            {t.faq.subtitle}
          </p>
        </div>

        <div className="divide-y divide-border-subtle border border-border-subtle rounded-sm bg-surface-card">
          {t.faq.items.map((item) => {
            const isOpen = openId === item.id;
            const buttonId = `faq-btn-${item.id}`;
            const panelId = `faq-panel-${item.id}`;

            return (
              <div key={item.id}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(item.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 sm:px-6 py-5 text-left hover:bg-surface-light/60 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-industrial-500"
                  >
                    <span className="text-base font-bold text-navy-950">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-industrial-600 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="px-5 sm:px-6 pb-5 pt-1 text-sm sm:text-base text-charcoal-700 leading-relaxed"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
