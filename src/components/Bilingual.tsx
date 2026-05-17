"use client";

import { useLang, t, type Bi } from "@/lib/i18n";

export function B({ bi, className = "" }: { bi: Bi; className?: string }) {
  const { lang } = useLang();
  return <span className={`${className} ${lang === "zh" ? "cjk" : ""}`.trim()}>{t(bi, lang)}</span>;
}

export function Para({ bi, className = "" }: { bi: Bi; className?: string }) {
  const { lang } = useLang();
  return (
    <p className={`${className} ${lang === "zh" ? "cjk leading-relaxed" : "leading-relaxed"}`.trim()}>
      {t(bi, lang)}
    </p>
  );
}
