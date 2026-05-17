"use client";

import { useLang } from "@/lib/i18n";

const STAGES = [
  { en: "Oral", zh: "口口相传", bits: "10⁵" },
  { en: "Writing", zh: "书写", bits: "10⁶" },
  { en: "Libraries", zh: "图书馆", bits: "10⁹" },
  { en: "Print", zh: "印刷", bits: "10¹¹" },
  { en: "Hard drives", zh: "硬盘", bits: "10¹⁵" },
  { en: "Cloud", zh: "云存储", bits: "10¹⁸" },
  { en: "Vector DBs", zh: "向量数据库", bits: "10¹⁹" },
  { en: "Model weights", zh: "模型权重", bits: "10²¹" },
];

export function MemoryStream() {
  const { lang } = useLang();
  return (
    <div className="cell p-6 md:p-8">
      <div className="flex items-center gap-2 mb-6">
        <div className="font-mono text-[10.5px] tracking-[0.28em] uppercase text-muted">
          {lang === "zh" ? "记忆基质演化" : "MEMORY SUBSTRATE · EVOLUTION"}
        </div>
        <div className="h-px flex-1 bg-line" />
      </div>
      <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
        {STAGES.map((s, i) => (
          <div key={i} className="flex flex-col items-center text-center gap-1 border border-line/70 px-2 py-3 hover:border-signal/40 transition">
            <div className="font-mono text-[10px] text-muted">{`L${i + 1}`}</div>
            <div className={`text-[12px] text-ink/90 leading-tight ${lang === "zh" ? "cjk" : ""}`}>
              {lang === "zh" ? s.zh : s.en}
            </div>
            <div className="font-mono text-[11px] text-signal mt-1">{s.bits}</div>
          </div>
        ))}
      </div>
      <div className="mt-5 text-[11px] text-muted font-mono">
        bits stored ↗ 16 orders of magnitude over 5,000 years
      </div>
    </div>
  );
}
