"use client";

import React from "react";
import { Banknote, QrCode, Landmark, CreditCard, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";
import { useLanguage } from "@/context/LanguageContext";

const ICON_MAP = {
  banknote: Banknote,
  qr: QrCode,
  landmark: Landmark,
  "credit-card": CreditCard,
} as const;

export function PaymentSection() {
  const { t } = useLanguage();

  return (
    <section className="bg-surface-light py-16 sm:py-20 lg:py-24 border-b border-border-subtle">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-widest text-industrial-600 font-semibold mb-2">
              {t.payment.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-navy-950">
              {t.payment.title}
            </h2>
            <p className="mt-3 text-base text-charcoal-500 leading-relaxed">
              {t.payment.subtitle}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {SITE_CONFIG.paymentMethods.map((method) => {
            const Icon = ICON_MAP[method.icon];
            const copy = t.payment.methods[method.id];

            return (
              <div
                key={method.id}
                className="bg-surface-card border border-border-subtle rounded-sm p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-surface-light border border-border-subtle text-navy-950">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span
                      className={`text-[11px] font-mono px-2 py-0.5 rounded-xs border ${
                        method.confirmed
                          ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                          : "bg-surface-light text-charcoal-500 border-border-subtle"
                      }`}
                    >
                      {method.confirmed ? t.payment.confirmedBadge : t.payment.pendingBadge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-navy-950">{copy.title}</h3>
                    <p className="mt-1.5 text-sm text-charcoal-500 leading-relaxed">
                      {copy.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex items-center gap-3 bg-white border border-border-subtle px-4 py-3.5 rounded-sm text-xs sm:text-sm text-charcoal-700">
          <ShieldCheck className="w-5 h-5 text-navy-800 shrink-0" aria-hidden="true" />
          <span>{t.payment.securityNote}</span>
        </div>
      </div>
    </section>
  );
}
