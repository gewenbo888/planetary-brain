"use client";

import { useLang } from "@/lib/i18n";
import { motion } from "framer-motion";

const SYSTEMS = [
  { en: "SWIFT", zh: "SWIFT", lat: "~ 1 s", c: "#3ed8a3" },
  { en: "Stablecoins", zh: "稳定币", lat: "< 60 s", c: "#3ed8a3" },
  { en: "DEX routers", zh: "去中心化路由", lat: "~ 12 s", c: "#a47df4" },
  { en: "Container fleets", zh: "集装箱舰队", lat: "real-time", c: "#5fdde9" },
  { en: "Cloud workloads", zh: "云负载", lat: "ms", c: "#4d8bff" },
  { en: "DNS / CDN", zh: "DNS / CDN", lat: "10 ms", c: "#4d8bff" },
  { en: "Compliance feeds", zh: "合规馈送", lat: "minutes", c: "#a47df4" },
  { en: "Agent meshes", zh: "智能体网格", lat: "sub-second", c: "#a47df4" },
];

export function CoordGrid() {
  const { lang } = useLang();
  return (
    <div className="cell p-6 md:p-8">
      <div className="flex items-center gap-2 mb-6">
        <div className="font-mono text-[10.5px] tracking-[0.28em] uppercase text-muted">
          {lang === "zh" ? "行星级实时协作" : "PLANETARY REAL-TIME COORDINATION"}
        </div>
        <div className="h-px flex-1 bg-line" />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {SYSTEMS.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="border border-line/70 p-4 hover:border-signal/40 transition"
          >
            <div className={`text-[13px] text-ink/90 ${lang === "zh" ? "cjk" : ""}`}>
              {lang === "zh" ? s.zh : s.en}
            </div>
            <div className="mt-3 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: s.c }} />
              <span className="font-mono text-[12px] tracking-[0.18em]" style={{ color: s.c }}>
                {s.lat}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
