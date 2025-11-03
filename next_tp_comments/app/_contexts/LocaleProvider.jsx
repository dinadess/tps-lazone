"use client";

import { useMemo, useState } from "react";
import { LocaleContext } from "./LocaleContext";

export function LocaleProvider({ children }) {
  const [locale, setLocale] = useState("english");

  const contextValue = useMemo(() => locale, [locale]);

  return <LocaleContext value={contextValue}>{children}</LocaleContext>;
}
