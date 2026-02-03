"use client";

import { useRouter, usePathname, useParams } from "next/navigation";
import { useCallback, useMemo } from "react";
import {
    parseLocale,
    formatLocale,
    DEFAULT_COUNTRY,
    DEFAULT_LANGUAGE,
    getCurrencyByCountry,
    type ParsedLocale,
} from "@/shared/config/locale-config";
import type { Language, Currency } from "@/shared/stores/localeSlice";

/**
 * Hook untuk navigasi dengan locale
 *
 * Contoh penggunaan:
 * const { locale, switchLanguage, switchCountry, localePath } = useLocaleRouter();
 *
 * switchLanguage("id"); // Ganti ke Bahasa Indonesia
 * switchCountry("sg");  // Ganti ke Singapore (SGD)
 * localePath("/hotels"); // Dapetin path dengan locale: "/en-id/hotels"
 */
export function useLocaleRouter() {
    const router = useRouter();
    const pathname = usePathname();
    const params = useParams();

    // Parse locale dari URL
    const localeSlug = (params.locale as string) || `${DEFAULT_LANGUAGE}-${DEFAULT_COUNTRY}`;

    const locale: ParsedLocale = useMemo(() => {
        const parsed = parseLocale(localeSlug);
        return (
            parsed || {
                language: DEFAULT_LANGUAGE,
                country: DEFAULT_COUNTRY,
                currency: getCurrencyByCountry(DEFAULT_COUNTRY),
            }
        );
    }, [localeSlug]);

    // Path tanpa locale prefix
    const pathWithoutLocale = useMemo(() => {
        const segments = pathname.split("/").filter(Boolean);
        // Hapus segment pertama (locale)
        return "/" + segments.slice(1).join("/");
    }, [pathname]);

    /**
     * Ganti bahasa, keep country yang sama
     */
    const switchLanguage = useCallback(
        (newLanguage: Language) => {
            const newLocale = formatLocale(newLanguage, locale.country);
            const newPath = `/${newLocale}${pathWithoutLocale}`;
            router.push(newPath);
        },
        [locale.country, pathWithoutLocale, router]
    );

    /**
     * Ganti country (otomatis ganti currency juga)
     */
    const switchCountry = useCallback(
        (newCountry: string) => {
            const newLocale = formatLocale(locale.language, newCountry);
            const newPath = `/${newLocale}${pathWithoutLocale}`;
            router.push(newPath);
        },
        [locale.language, pathWithoutLocale, router]
    );

    /**
     * Generate path dengan locale prefix
     */
    const localePath = useCallback(
        (path: string) => {
            const cleanPath = path.startsWith("/") ? path : `/${path}`;
            return `/${localeSlug}${cleanPath}`;
        },
        [localeSlug]
    );

    return {
        locale,
        localeSlug,
        switchLanguage,
        switchCountry,
        localePath,
    };
}
