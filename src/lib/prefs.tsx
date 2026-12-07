import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Lang = "fa" | "en";
export type Theme = "dark" | "light";

type Prefs = {
  lang: Lang;
  theme: Theme;
  dir: "rtl" | "ltr";
  setLang: (l: Lang) => void;
  setTheme: (t: Theme) => void;
  /** Pick the Persian or English string for the current language. */
  t: (fa: string, en: string) => string;
  fmt: (n: number) => string;
};

const PrefsContext = createContext<Prefs | null>(null);
const KEY = "nexus.prefs.v1"; // UI preferences only — never secrets.

export function PrefsProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fa");
  const [theme, setThemeState] = useState<Theme>("dark");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const p = JSON.parse(raw) as Partial<{ lang: Lang; theme: Theme }>;
        if (p.lang === "fa" || p.lang === "en") setLangState(p.lang);
        if (p.theme === "dark" || p.theme === "light") setThemeState(p.theme);
      }
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    const el = document.documentElement;
    el.lang = lang;
    el.dir = lang === "fa" ? "rtl" : "ltr";
    el.classList.toggle("dark", theme === "dark");
    localStorage.setItem(KEY, JSON.stringify({ lang, theme }));
  }, [lang, theme]);

  const t = useCallback((fa: string, en: string) => (lang === "fa" ? fa : en), [lang]);
  const fmt = useCallback(
    (n: number) => new Intl.NumberFormat(lang === "fa" ? "fa-IR" : "en-US").format(n),
    [lang],
  );

  const value = useMemo<Prefs>(
    () => ({ lang, theme, dir: lang === "fa" ? "rtl" : "ltr", setLang: setLangState, setTheme: setThemeState, t, fmt }),
    [lang, theme, t, fmt],
  );
  return <PrefsContext.Provider value={value}>{children}</PrefsContext.Provider>;
}

export function usePrefs() {
  const c = useContext(PrefsContext);
  if (!c) throw new Error("usePrefs must be inside PrefsProvider");
  return c;
}
