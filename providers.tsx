"use client";

import { StoreProvider } from "@/shared/stores/provider";
import { MswProvider } from "@/shared/providers/MswProvider";

/**
 * Provider utama - wrapper untuk semua provider yang dipake di app
 *
 * MSW (Mock Service Worker) state di-manage oleh MswProvider.
 * RTK Query hooks pakai `useMswReady()` untuk skip query sampai MSW ready.
 *
 * Ini menghindari hydration mismatch karena struktur component sama
 * di server dan client.
 */
export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MswProvider>
      <StoreProvider>{children}</StoreProvider>
    </MswProvider>
  );
}
