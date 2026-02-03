import { getRequestConfig } from "next-intl/server";
import { SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE } from "@/shared/config/locale-config";
import type { Language } from "@/shared/stores/localeSlice";

/**
 * Konfigurasi request untuk next-intl
 *
 * Function ini dipanggil setiap request untuk setup i18n.
 * Locale diambil dari URL param [locale], bukan dari cookie.
 */
export default getRequestConfig(async ({ requestLocale }) => {
  // Ambil locale dari request (dari URL segment [locale])
  const requestedLocale = await requestLocale;

  // Validasi locale - hanya ambil bagian bahasa dari format "en-id"
  let locale: Language = DEFAULT_LANGUAGE;

  if (requestedLocale) {
    // Bisa terima format "en" atau "en-id"
    const langPart = requestedLocale.split("-")[0] as Language;
    if (SUPPORTED_LANGUAGES.includes(langPart)) {
      locale = langPart;
    }
  }

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
    timeZone: "Asia/Jakarta",
  };
});
