"use client";

import { useLang } from "@/lib/i18n";
import { motion } from "framer-motion";

const STAGES = [
  { en: "Embed", zh: "嵌入", color: "#4d8bff" },
  { en: "Attend", zh: "注意", color: "#4d8bff" },
  { en: "Recall", zh: "回忆", color: "#3ed8a3" },
  { en: "Reason", zh: "推理", color: "#a47df4" },
  { en: "Plan", zh: "规划", color: "#a47df4" },
  { en: "Act", zh: "行动", color: "#3ed8a3" },
];

export function AICortex() {
  const { lang } = useLang();
  return (
    <div className="cell p-6 md:p-8">
      <div className="flex items-center gap-2 mb-6">
        <div className="font-mono text-[10.5px] tracking-[0.28em] uppercase text-muted">
          {lang === "zh" ? "外部认知 · 推理管线" : "EXTERNAL COGNITION · INFERENCE PIPELINE"}
        </div>
        <div className="h-px flex-1 bg-line" />
      </div>

      <div className="grid grid-cols-6 gap-2">
        {STAGES.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className="border border-line/70 p-3 text-center hover:border-cortex/50 transition group"
          >
            <div className="font-mono text-[10px] text-muted">T{i + 1}</div>
            <div className="mx-auto my-2 h-6 w-6 rounded-full" style={{ background: s.color, opacity: 0.25 }} />
            <div className={`text-[13px] text-ink/90 ${lang === "zh" ? "cjk" : ""}`}>
              {lang === "zh" ? s.zh : s.en}
            </div>
          </motion.div>
        ))}
      </div>

      <svg viewBox="0 0 1100 70" className="w-full h-auto mt-4">
        {Array.from({ length: 60 }).map((_, i) => {
          const x = 20 + i * 17;
          return (
            <motion.circle
              key={i}
              cx={x}
              cy={35}
              r="2"
              fill="#4d8bff"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.2, 1, 0.2] }}
              transition={{ duration: 1.4, repeat: Infinity, delay: (i % 12) * 0.08 }}
            />
          );
        })}
      </svg>

      <div className="mt-2 text-[11px] text-muted font-mono">
        token stream → distributed cortical computation → next token
      </div>
    </div>
  );
}
