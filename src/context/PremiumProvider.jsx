import { useEffect, useMemo, useState } from "react";

import { PremiumContext } from "./PremiumContext";

const STORAGE_KEY = "chill-premium-active";

function PremiumProvider({ children }) {
  const [isPremium, setIsPremium] = useState(() => {
    return localStorage.getItem(STORAGE_KEY) === "true";
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, String(isPremium));
  }, [isPremium]);

  const value = useMemo(
    () => ({
      isPremium,
      activatePremium: () => setIsPremium(true),
      deactivatePremium: () => setIsPremium(false),
    }),
    [isPremium],
  );

  return <PremiumContext.Provider value={value}>{children}</PremiumContext.Provider>;
}

export default PremiumProvider;
