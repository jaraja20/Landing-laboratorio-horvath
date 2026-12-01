import React, { createContext, useContext, useState, useCallback, useMemo, useEffect } from "react";
import { translations } from "./translations";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  // Siempre se arranca en español para coincidir con el HTML generado en el build
  const [lang, setLangState] = useState("es");

  useEffect(() => {
    try {
      if (window.localStorage.getItem("horvath_lang") === "en") {
        setLangState("en");
        document.documentElement.lang = "en";
      }
    } catch (e) {}
  }, []);

  const setLang = useCallback((l) => {
    setLangState(l);
    try { window.localStorage.setItem("horvath_lang", l); } catch (e) {}
    document.documentElement.lang = l === "en" ? "en" : "es-PY";
  }, []);

  const toggle = useCallback(() => setLang(lang === "es" ? "en" : "es"), [lang, setLang]);

  const value = useMemo(
    () => ({ lang, setLang, toggle, t: translations[lang] }),
    [lang, setLang, toggle]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
}
