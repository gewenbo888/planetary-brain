"use client";

import Link from "next/link";
import { LangToggle, useLang, t } from "@/lib/i18n";

const NAV = [
  { href: "/", en: "Index", zh: "目录" },
  { href: "/timeline", en: "Timeline", zh: "时间轴" },
  { href: "/layers", en: "Layers", zh: "分层" },
  { href: "/risks", en: "Failure", zh: "风险" },
];

export function NavBar() {
  const { lang } = useLang();
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-bg/72 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1480px] items-center justify-between px-6 py-3.5">
        <Link href="/" className="flex items-center gap-3 group">
          <svg width="22" height="22" viewBox="0 0 32 32" className="text-neural">
            <circle cx="16" cy="16" r="9" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="16" cy="16" r="2.5" fill="#3ed8a3" />
            <circle cx="6" cy="10" r="1.2" fill="#4d8bff" />
            <circle cx="26" cy="10" r="1.2" fill="#a47df4" />
            <circle cx="6" cy="22" r="1.2" fill="#a47df4" />
            <circle cx="26" cy="22" r="1.2" fill="#4d8bff" />
            <line x1="6" y1="10" x2="16" y2="16" stroke="currentColor" strokeWidth="0.5" opacity="0.7" />
            <line x1="26" y1="10" x2="16" y2="16" stroke="#a47df4" strokeWidth="0.5" opacity="0.7" />
            <line x1="6" y1="22" x2="16" y2="16" stroke="#a47df4" strokeWidth="0.5" opacity="0.7" />
            <line x1="26" y1="22" x2="16" y2="16" stroke="currentColor" strokeWidth="0.5" opacity="0.7" />
          </svg>
          <div className="flex flex-col leading-none">
            <span className="font-mono text-[10.5px] tracking-[0.28em] text-muted uppercase">planetary-brain</span>
            <span className={`text-[13px] mt-0.5 ${lang === "zh" ? "cjk" : ""}`}>
              {lang === "zh" ? "行星大脑" : "The Planetary Brain"}
            </span>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.22em]">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="px-3 py-1.5 text-muted hover:text-ink transition">
              <span className={lang === "zh" ? "cjk" : ""}>{t({ en: n.en, zh: n.zh }, lang)}</span>
            </Link>
          ))}
        </nav>
        <LangToggle />
      </div>
    </header>
  );
}
