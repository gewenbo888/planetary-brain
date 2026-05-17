"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type Lang = "en" | "zh";
export type Bi = { en: string; zh: string };

const LangCtx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({
  lang: "en",
  setLang: () => {},
});

const KEY = "pb:lang";

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = (typeof window !== "undefined" && (localStorage.getItem(KEY) as Lang | null)) || null;
    if (saved === "en" || saved === "zh") return setLangState(saved);
    const nav = typeof navigator !== "undefined" ? navigator.language.toLowerCase() : "";
    if (nav.startsWith("zh")) setLangState("zh");
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem(KEY, l); } catch {}
  };

  return <LangCtx.Provider value={{ lang, setLang }}>{children}</LangCtx.Provider>;
}

export const useLang = () => useContext(LangCtx);

export function t(bi: Bi, lang: Lang): string {
  return lang === "zh" ? bi.zh : bi.en;
}

export function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <div className="inline-flex border border-line text-[11px] font-mono uppercase tracking-[0.22em]">
      <button
        onClick={() => setLang("en")}
        className={`px-3 py-1.5 transition ${lang === "en" ? "bg-neural/15 text-ink" : "text-muted hover:text-ink"}`}
      >
        EN
      </button>
      <button
        onClick={() => setLang("zh")}
        className={`px-3 py-1.5 transition cjk ${lang === "zh" ? "bg-neural/15 text-ink" : "text-muted hover:text-ink"}`}
      >
        中文
      </button>
    </div>
  );
}
