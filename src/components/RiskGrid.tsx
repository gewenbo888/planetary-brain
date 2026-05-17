"use client";

import { useLang, t } from "@/lib/i18n";
import { risks } from "@/data/risks";
import { motion } from "framer-motion";

const SEVERITY: Record<string, { c: string; label: { en: string; zh: string } }> = {
  high: { c: "#ffb547", label: { en: "high", zh: "高" } },
  critical: { c: "#ff7a6b", label: { en: "critical", zh: "严重" } },
  extinction: { c: "#ff3858", label: { en: "extinction-class", zh: "存亡级" } },
};

export function RiskGrid({ compact = false }: { compact?: boolean }) {
  const { lang } = useLang();
  return (
    <div className={compact ? "" : "cell p-6 md:p-8"}>
      {!compact && (
        <div className="flex items-center gap-2 mb-6">
          <div className="font-mono text-[10.5px] tracking-[0.28em] uppercase text-warn">
            {lang === "zh" ? "失效模式 · FAILURE MODES" : "FAILURE MODES · 失效模式"}
          </div>
          <div className="h-px flex-1 bg-line" />
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {risks.map((r, i) => {
          const sev = SEVERITY[r.severity];
          return (
            <motion.div
              key={r.slug}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="border border-line/70 p-5 hover:border-warn/50 transition relative overflow-hidden group"
            >
              <div
                className="absolute left-0 top-0 h-full w-[3px]"
                style={{ background: sev.c }}
              />
              <div className="flex items-baseline justify-between gap-3 mb-3">
                <h3 className={`text-[16px] text-ink ${lang === "zh" ? "cjk" : ""}`}>{t(r.title, lang)}</h3>
                <span
                  className="font-mono text-[9.5px] tracking-[0.22em] uppercase"
                  style={{ color: sev.c }}
                >
                  {t(sev.label, lang)}
                </span>
              </div>
              <p className={`text-[13.5px] text-ink/72 leading-relaxed ${lang === "zh" ? "cjk" : ""}`}>
                {t(r.body, lang)}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
