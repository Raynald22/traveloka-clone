"use client";

import { createContext, useContext, type ReactNode } from "react";
import { useLocaleRouter } from "@/shared/hooks/useLocaleRouter";
import type { Language, Currency } from "@/shared/stores/localeSlice";

interface LocaleContextType {
  language: Language;
  currency: Currency;
  country: string;
  switchLanguage: (lang: Language) => void;
  switchCountry: (country: string) => void;
  localePath: (path: string) => string;
}

const LocaleContext = createContext<LocaleContextType | null>(null);

interface LocaleProviderProps {
  children: ReactNode;
}

/**
 * Provider untuk akses locale di seluruh app
 *
 * Locale sekarang dibaca dari URL, bukan cookie.
 * Contoh: /en-id/hotels -> { language: "en", country: "id", currency: "IDR" }
 */
export function LocaleProvider({ children }: LocaleProviderProps) {
  const { locale, switchLanguage, switchCountry, localePath } = useLocaleRouter();

  return (
    <LocaleContext.Provider
      value={{
        language: locale.language,
        currency: locale.currency,
        country: locale.country,
        switchLanguage,
        switchCountry,
        localePath,
      }}
    >
      {children}
    </LocaleContext.Provider>
  );
}

/**
 * Hook untuk akses locale context
 */
export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale harus dipake di dalam LocaleProvider");
  }
  return context;
}
