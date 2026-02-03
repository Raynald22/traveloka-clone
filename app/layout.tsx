import type { Metadata } from "next";
import "./globals.css";
import { godwit } from "./fonts";

export const metadata: Metadata = {
  title: {
    default: "Traveloka - Discounts up to 50% Flights, Hotels & Activities",
    template: "%s",
  },
  description:
    "Save big with Traveloka promo up to 50% off for flight tickets, hotel, buses, trains & attractions.",
  keywords: ["traveloka", "travel", "booking", "flights", "hotels", "trains", "bus"],
  authors: [{ name: "Traveloka" }],
  openGraph: {
    type: "website",
    siteName: "Traveloka",
    locale: "en_US",
  },
};

/**
 * Root Layout
 *
 * Layout paling atas yang wrap semua halaman.
 * Locale-specific logic dipindah ke [locale]/layout.tsx
 *
 * Note: html dan body tag ada di sini supaya bisa dipakai
 * oleh semua routes termasuk not-found di root level.
 * Lang attribute di-set "en" sebagai default, akan di-override
 * oleh locale layout untuk routes dengan locale.
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${godwit.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
