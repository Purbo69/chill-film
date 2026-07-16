import { createContext, useContext } from "react";

export const PremiumContext = createContext(null);

export function usePremium() {
  const context = useContext(PremiumContext);

  if (!context) {
    throw new Error("usePremium harus digunakan di dalam PremiumProvider");
  }

  return context;
}
