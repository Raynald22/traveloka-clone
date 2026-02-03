/**
 * Konfigurasi Locale
 *
 * File ini berisi konfigurasi untuk internasionalisasi (i18n)
 * dengan format URL: /{bahasa}-{negara} contoh: /en-id, /id-id
 *
 * - Bahasa: en (English), id (Indonesia)
 * - Negara: kode negara ISO 3166-1 alpha-2 (id, sg, my, dll)
 */

import { type Currency, type Language } from "@/shared/stores/localeSlice";

// Bahasa yang didukung
export const SUPPORTED_LANGUAGES: Language[] = ["en", "id"];

// Mapping kode negara ke currency
// Contoh: "id" -> "IDR", "sg" -> "SGD"
export const COUNTRY_CURRENCY_MAP: Record<string, Currency> = {
    id: "IDR",
    sg: "SGD",
    my: "MYR",
    th: "THB",
    vn: "VND",
    ph: "PHP",
    au: "AUD",
    us: "USD",
    gb: "GBP",
    jp: "JPY",
    kr: "KRW",
    cn: "CNY",
    hk: "HKD",
    tw: "TWD",
    in: "INR",
    ae: "AED",
    sa: "SAR",
    eu: "EUR",
};

// Kode negara yang didukung (ambil dari mapping di atas)
export const SUPPORTED_COUNTRIES = Object.keys(COUNTRY_CURRENCY_MAP);

// Default locale kalo user akses tanpa locale di URL
export const DEFAULT_LANGUAGE: Language = "en";
export const DEFAULT_COUNTRY = "id";
export const DEFAULT_LOCALE = `${DEFAULT_LANGUAGE}-${DEFAULT_COUNTRY}`;

// Tipe untuk parsed locale
export interface ParsedLocale {
    language: Language;
    country: string;
    currency: Currency;
}

/**
 * Parse locale slug dari URL jadi object
 * Contoh: "en-id" -> { language: "en", country: "id", currency: "IDR" }
 */
export function parseLocale(slug: string): ParsedLocale | null {
    const parts = slug.toLowerCase().split("-");

    if (parts.length !== 2) return null;

    const [lang, country] = parts;

    // Validasi bahasa
    if (!SUPPORTED_LANGUAGES.includes(lang as Language)) return null;

    // Validasi negara
    if (!SUPPORTED_COUNTRIES.includes(country)) return null;

    const currency = COUNTRY_CURRENCY_MAP[country];

    return {
        language: lang as Language,
        country,
        currency,
    };
}

/**
 * Format locale jadi slug untuk URL
 * Contoh: ("en", "id") -> "en-id"
 */
export function formatLocale(language: Language, country: string): string {
    return `${language}-${country.toLowerCase()}`;
}

/**
 * Reverse lookup: dapetin country code dari currency
 * Contoh: "IDR" -> "id", "SGD" -> "sg"
 */
export function getCountryByCurrency(currency: Currency): string | null {
    const entry = Object.entries(COUNTRY_CURRENCY_MAP).find(
        ([, curr]) => curr === currency
    );
    return entry ? entry[0] : null;
}

/**
 * Cek apakah slug locale valid
 */
export function isValidLocale(slug: string): boolean {
    return parseLocale(slug) !== null;
}

/**
 * Dapetin currency dari kode negara
 */
export function getCurrencyByCountry(country: string): Currency {
    return COUNTRY_CURRENCY_MAP[country.toLowerCase()] || "IDR";
}
