import { createContext, useContext } from "react";

export const LocaleContext = createContext(undefined);

export function useLocaleContext() {
  const context = useContext(LocaleContext);

  if (!context) {
    throw new Error("useContext must be used inside LocaleProvider");
  }

  return context;
}
