import type { Locale } from "../site-config";
import { es } from "./es";
import { en } from "./en";

export const dictionaries = {
  es,
  en,
} as const;

export function getDictionary(locale: Locale) {
  return dictionaries[locale] ?? dictionaries.es;
}
