import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { translations, Language, TranslationKey } from "../i18n/translations";

type Theme = "light" | "dark";

interface AppContextType {
  theme: Theme;
  language: Language;
  direction: "ltr" | "rtl";
  t: (key: TranslationKey) => string;
  toggleTheme: () => void;
  toggleLanguage: () => void;
}

const AppContext = createContext<AppContextType>({
  theme: "light",
  language: "en",
  direction: "ltr",
  t: (key) => key,
  toggleTheme: () => { },
  toggleLanguage: () => { },
});

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [language, setLanguage] = useState<Language>("en");

  const direction = language === "ar" ? "rtl" : "ltr";

  // Apply dark class
  useEffect(() => {
    const html = document.documentElement;
    if (theme === "dark") {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }
  }, [theme]);

  // Apply dir + lang attributes
  useEffect(() => {
    document.documentElement.setAttribute("dir", direction);
    document.documentElement.setAttribute("lang", language);
  }, [language, direction]);

  const t = (key: TranslationKey): string =>
    (translations[language] as Record<string, string>)[key] ?? (translations.en as Record<string, string>)[key] ?? key;

  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));
  const toggleLanguage = () => setLanguage((l) => (l === "en" ? "ar" : "en"));

  return (
    <AppContext.Provider value={{ theme, language, direction, t, toggleTheme, toggleLanguage }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}
