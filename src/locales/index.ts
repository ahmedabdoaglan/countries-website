// Localization system index - Modern translation management
import { en } from "./en";
import { ar } from "./ar";

// Define available languages
export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];

// Translation object structure
export const translations = {
  en,
  ar,
} as const;

// Type for translation keys (for TypeScript autocomplete)
export type TranslationKey = typeof en;

// Helper function to get translation by locale
export function getTranslation(locale: Locale): TranslationKey {
  return translations[locale];
}

// Helper function to get nested translation value
export function getNestedValue(obj: any, path: string): string {
  return path.split(".").reduce((current, key) => current?.[key], obj) || path;
}

// Default locale
export const defaultLocale: Locale = "en";

// RTL languages
export const rtlLocales: Locale[] = ["ar"];

// Check if locale is RTL
export function isRTL(locale: Locale): boolean {
  return rtlLocales.includes(locale);
}

// Get locale display name
export function getLocaleDisplayName(
  locale: Locale,
  currentLocale: Locale
): string {
  const names = {
    en: { en: "English", ar: "الإنجليزية" },
    ar: { en: "العربية", ar: "Arabic" },
  };
  return names[locale][currentLocale];
}

// Export individual translations for direct import
export { en, ar };
