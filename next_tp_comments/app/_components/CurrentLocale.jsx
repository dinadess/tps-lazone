"use client";

import React from "react";
import { useLocaleContext } from "../_contexts/LocaleContext";

export default function CurrentLocale() {
  const locale = useLocaleContext();

  return <h1>Current locale : {locale}</h1>;
}
