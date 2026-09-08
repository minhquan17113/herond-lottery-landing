"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { detectOs, type Os } from "@/lib/platform";

const OsContext = createContext<Os>("Other");

/**
 * Provides the OS resolved on the server (from the request User-Agent in
 * page.tsx) as the initial value, so SSR and first paint already carry the
 * platform-correct copy. After mount the client re-detects — only the client
 * can see maxTouchPoints, which is what catches iPads in desktop mode — and
 * corrects the value if it disagrees.
 */
export function OsProvider({ initialOs, children }: { initialOs: Os; children: ReactNode }) {
  const [os, setOs] = useState<Os>(initialOs);

  useEffect(() => {
    const clientOs = detectOs();
    setOs((prev) => (prev === clientOs ? prev : clientOs));
  }, []);

  return <OsContext.Provider value={os}>{children}</OsContext.Provider>;
}

/** Server-safe platform hook: SSR/first render use the server-resolved OS. */
export function useOs(): Os {
  return useContext(OsContext);
}
