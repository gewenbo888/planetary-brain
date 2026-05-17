"use client";

import { useLang } from "@/lib/i18n";

export function Footer() {
  const { lang } = useLang();
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-[1480px] px-6 py-10 flex flex-col md:flex-row gap-4 items-start md:items-end justify-between text-[12px] text-muted font-mono uppercase tracking-[0.18em]">
        <div>
          <div>THE PLANETARY BRAIN</div>
          <div className="cjk text-[11px] tracking-[0.18em] mt-1 text-muted/80">行星大脑</div>
        </div>
        <div className="text-right">
          <a href="https://psyverse.fun" className="hover:text-ink transition">PSYVERSE.FUN</a>
          <div className="text-muted/70 mt-1">© GEWENBO · {new Date().getFullYear()}</div>
        </div>
      </div>
    </footer>
  );
}
