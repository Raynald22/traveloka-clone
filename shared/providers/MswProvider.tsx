"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { startMsw } from "@/shared/config/msw";

interface MswContextType {
  isReady: boolean;
}

const MswContext = createContext<MswContextType>({ isReady: false });

/**
 * Provider untuk MSW ready state
 *
 * RTK Query hooks bisa pakai `useMswReady()` untuk skip query
 * sampai MSW benar-benar ready.
 */
export function MswProvider({ children }: { children: ReactNode }) {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    startMsw().then(() => {
      setIsReady(true);
    });
  }, []);

  return (
    <MswContext.Provider value={{ isReady }}>
      {children}
    </MswContext.Provider>
  );
}

/**
 * Hook untuk cek apakah MSW sudah ready
 */
export function useMswReady() {
  return useContext(MswContext).isReady;
}
