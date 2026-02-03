import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import {
  parseLocale,
  SUPPORTED_LANGUAGES,
  SUPPORTED_COUNTRIES,
  formatLocale,
} from "@/shared/config/locale-config";
import Providers from "@/providers";

import { LocaleProvider } from "@/shared/providers/LocaleProvider";

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

/**
 * Generate static params untuk semua kombinasi locale
 * Ini bikin Next.js pre-render semua halaman untuk tiap locale
 */
export function generateStaticParams() {
  const params: { locale: string }[] = [];

  for (const lang of SUPPORTED_LANGUAGES) {
    for (const country of SUPPORTED_COUNTRIES) {
      params.push({ locale: formatLocale(lang, country) });
    }
  }

  return params;
}

/**
 * Layout untuk route dengan locale
 * Contoh: /en-id/hotels, /id-sg/flights
 */
export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  // Parse dan validasi locale
  const parsed = parseLocale(locale);

  if (!parsed) {
    // Locale tidak valid, tampilkan 404
    notFound();
  }

  // Set locale untuk server components
  setRequestLocale(parsed.language);

  // Ambil messages untuk bahasa yang dipilih
  const messages = await getMessages();

  return (
    <NextIntlClientProvider
      locale={parsed.language}
      messages={messages}
      timeZone="Asia/Jakarta"
    >
      <Providers>
        <LocaleProvider>{children}</LocaleProvider>
      </Providers>
    </NextIntlClientProvider>
  );
}
