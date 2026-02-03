"use client";

import { useEffect } from "react";
import { initMsw } from "@/mocks/init";

export function MswProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    initMsw();
  }, []);

  return <>{children}</>;
}
