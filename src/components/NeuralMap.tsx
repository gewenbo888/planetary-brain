"use client";

import { useLang, t } from "@/lib/i18n";
import { mappings } from "@/data/mappings";

export function NeuralMap() {
  const { lang } = useLang();
  return (
    <div className="cell p-6 md:p-8">
      <div className="flex items-center gap-2 mb-6">
        <div className="font-mono text-[10.5px] tracking-[0.28em] uppercase text-muted">
          {lang === "zh" ? "生物 → 技术 映射" : "BIOLOGY → TECHNOLOGY MAPPING"}
        </div>
        <div className="h-px flex-1 bg-line" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-4">
        {mappings.map((m, i) => (
          <div key={i} className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 py-2 border-b border-line/60">
            <div className={`text-[14px] text-ink/85 ${lang === "zh" ? "cjk" : ""}`}>{t(m.bio, lang)}</div>
            <div className="font-mono text-[11px] text-neural">→</div>
            <div className={`text-[14px] text-signal/95 ${lang === "zh" ? "cjk" : ""}`}>{t(m.tech, lang)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
