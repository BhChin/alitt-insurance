"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

type CoverageContextValue = {
  ticked: ReadonlySet<string>;
  setTicked: (id: string, on: boolean) => void;
};

const CoverageContext = createContext<CoverageContextValue>({
  ticked: new Set(),
  setTicked: () => {},
});

/**
 * Shares the § 2 ticks with the § 6 form. The checkboxes themselves carry
 * form="quote-form", so ticks are submitted even without JavaScript; this
 * context only drives the summary and the pre-filled list.
 */
export function CoverageProvider({ children }: { children: React.ReactNode }) {
  const [ticked, setState] = useState<ReadonlySet<string>>(new Set());

  const setTicked = useCallback((id: string, on: boolean) => {
    setState((prev) => {
      const next = new Set(prev);
      if (on) next.add(id);
      else next.delete(id);
      return next;
    });
  }, []);

  const value = useMemo(() => ({ ticked, setTicked }), [ticked, setTicked]);
  return <CoverageContext.Provider value={value}>{children}</CoverageContext.Provider>;
}

export function useCoverage() {
  return useContext(CoverageContext);
}
