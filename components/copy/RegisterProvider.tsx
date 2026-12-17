"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Register } from "@/content/site";

const STORAGE_KEY = "alitt:register";

type RegisterContextValue = {
  register: Register;
  setRegister: (r: Register) => void;
  toggle: () => void;
};

const RegisterContext = createContext<RegisterContextValue>({
  register: "plain",
  setRegister: () => {},
  toggle: () => {},
});

/**
 * Holds the Legalese / Plain English state.
 * The server always renders "plain" (the default for most visitors, so no flash);
 * a stored choice is read after hydration.
 */
export function RegisterProvider({ children }: { children: React.ReactNode }) {
  const [register, setRegisterState] = useState<Register>("plain");

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === "legal" || stored === "plain") setRegisterState(stored);
    } catch {
      /* storage unavailable: stay plain */
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.register = register;
  }, [register]);

  const setRegister = useCallback((r: Register) => {
    setRegisterState(r);
    try {
      window.localStorage.setItem(STORAGE_KEY, r);
    } catch {
      /* ignore */
    }
  }, []);

  const toggle = useCallback(() => {
    setRegister(register === "plain" ? "legal" : "plain");
  }, [register, setRegister]);

  const value = useMemo(() => ({ register, setRegister, toggle }), [register, setRegister, toggle]);

  return <RegisterContext.Provider value={value}>{children}</RegisterContext.Provider>;
}

export function useRegister() {
  return useContext(RegisterContext);
}
