"use client";

import React, { useSyncExternalStore } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { getAnalyticsConsent, setAnalyticsConsent } from "@/lib/analytics";

const CONSENT_CHANGE_EVENT = "ferrotecnia-consent-change";

function subscribeConsent(callback: () => void) {
  window.addEventListener(CONSENT_CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CONSENT_CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function ConsentBanner() {
  const { t } = useLanguage();
  const consent = useSyncExternalStore(
    subscribeConsent,
    () => getAnalyticsConsent(),
    () => "accepted" as const
  );

  if (consent !== "unset") return null;

  const choose = (choice: "accepted" | "essential_only") => {
    setAnalyticsConsent(choice);
    window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT));
  };

  return (
    <div
      role="region"
      aria-label="Analytics consent"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-40 bg-navy-950 text-white border border-white/15 rounded-sm p-4 shadow-xl"
    >
      <p className="text-xs text-slate-300 leading-relaxed">{t.consent.message}</p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => choose("accepted")}
          className="bg-industrial-500 hover:bg-industrial-600 text-white text-xs font-semibold px-3 py-2 rounded-xs transition-colors cursor-pointer"
        >
          {t.consent.accept}
        </button>
        <button
          type="button"
          onClick={() => choose("essential_only")}
          className="bg-white/10 hover:bg-white/15 text-slate-200 text-xs font-medium px-3 py-2 rounded-xs border border-white/15 transition-colors cursor-pointer"
        >
          {t.consent.essentialOnly}
        </button>
      </div>
    </div>
  );
}
