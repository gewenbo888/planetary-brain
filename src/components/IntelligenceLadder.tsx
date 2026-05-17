"use client";

import { useLang, t } from "@/lib/i18n";
import { timeline } from "@/data/timeline";
import { motion } from "framer-motion";

const STAGES = [
  { name: { en: "Cell", zh: "细胞" }, scale: "10¹⁴", c: "#3ed8a3" },
  { name: { en: "Nervous system", zh: "神经系统" }, scale: "10⁹", c: "#3ed8a3" },
  { name: { en: "Brain", zh: "大脑" }, scale: "10¹¹", c: "#4d8bff" },
  { name: { en: "Society", zh: "社会" }, scale: "10⁹", c: "#4d8bff" },
  { name: { en: "Internet", zh: "互联网" }, scale: "10¹⁰", c: "#a47df4" },
  { name: { en: "Planetary brain", zh: "行星大脑" }, scale: "10¹¹+", c: "#a47df4" },
];

export function IntelligenceLadder() {
  const { lang } = useLang();
  return (
    <div className="cell p-6 md:p-8">
      <div className="flex items-center gap-2 mb-6">
        <div className="font-mono text-[10.5px] tracking-[0.28em] uppercase text-muted">
          {lang === "zh" ? "智能阶梯 · INTELLIGENCE LADDER" : "INTELLIGENCE LADDER · 智能阶梯"}
        </div>
        <div className="h-px flex-1 bg-line" />
      </div>

      <svg viewBox="0 0 1200 220" className="w-full h-auto">
        <line x1="40" y1="170" x2="1160" y2="170" stroke="#1a2233" strokeWidth="1" />
        {STAGES.map((s, i) => {
          const x = 80 + i * 200;
          return (
            <g key={i}>
              <motion.circle
                cx={x}
                cy={170}
                r={6 + i * 1.4}
                fill={s.c}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
              />
              <circle cx={x} cy={170} r={(6 + i * 1.4) * 2.6} fill={s.c} opacity={0.12} />
              <text x={x} y={210} textAnchor="middle" fill="#e6f1ff" opacity="0.85" fontSize="13" className={lang === "zh" ? "cjk" : ""}>
                {t(s.name, lang)}
              </text>
              <text x={x} y={140} textAnchor="middle" fill={s.c} fontSize="13" fontFamily="ui-monospace, monospace">
                {s.scale}
              </text>
              {i < STAGES.length - 1 && (
                <motion.line
                  x1={x + 12}
                  y1={170}
                  x2={x + 188}
                  y2={170}
                  stroke={s.c}
                  strokeWidth="1"
                  strokeDasharray="4 8"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.12 + 0.1 }}
                />
              )}
            </g>
          );
        })}
      </svg>

      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-2 text-[12px] text-muted">
        {timeline.slice(-8).map((r, i) => (
          <div key={i} className="flex items-baseline gap-2">
            <span className="font-mono text-neural">{r.era}</span>
            <span className={lang === "zh" ? "cjk" : ""}>{t(r.name, lang)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
