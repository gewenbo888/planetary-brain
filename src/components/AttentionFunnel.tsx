"use client";

import { useLang } from "@/lib/i18n";
import { motion } from "framer-motion";

export function AttentionFunnel() {
  const { lang } = useLang();
  return (
    <div className="cell p-6 md:p-8">
      <div className="flex items-center gap-2 mb-6">
        <div className="font-mono text-[10.5px] tracking-[0.28em] uppercase text-muted">
          {lang === "zh" ? "注意力路由 · ATTENTION ROUTING" : "ATTENTION ROUTING · 注意力路由"}
        </div>
        <div className="h-px flex-1 bg-line" />
      </div>
      <svg viewBox="0 0 1100 380" className="w-full h-auto">
        {/* sources */}
        {Array.from({ length: 18 }).map((_, i) => {
          const x = 80;
          const y = 40 + i * 17;
          return (
            <motion.line
              key={i}
              x1={x}
              y1={y}
              x2={520}
              y2={190}
              stroke="#4d8bff"
              strokeOpacity="0.35"
              strokeWidth="1"
              strokeDasharray="3 8"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, delay: i * 0.04 }}
            />
          );
        })}
        {Array.from({ length: 18 }).map((_, i) => (
          <circle key={`s-${i}`} cx={70} cy={40 + i * 17} r="2.5" fill="#4d8bff" opacity="0.8" />
        ))}
        <text x="40" y="370" fill="#6b7a96" fontSize="11" fontFamily="ui-monospace">
          {lang === "zh" ? "数十亿人类注意力流" : "billions of attention streams"}
        </text>

        {/* central optimizer */}
        <g transform="translate(540 190)">
          <circle r="68" fill="none" stroke="#a47df4" strokeOpacity="0.4" strokeWidth="1" />
          <circle r="58" fill="#0c1726" stroke="#a47df4" strokeWidth="1.2" />
          <text textAnchor="middle" y={-6} fill="#a47df4" fontSize="11" fontFamily="ui-monospace" letterSpacing="0.18em">
            P(engagement)
          </text>
          <text textAnchor="middle" y={12} fill="#e6f1ff" fontSize="13" className={lang === "zh" ? "cjk" : ""}>
            {lang === "zh" ? "推荐优化器" : "Recommender"}
          </text>
          <text textAnchor="middle" y={30} fill="#6b7a96" fontSize="10" fontFamily="ui-monospace">
            10⁴ signals/inference
          </text>
        </g>

        {/* output fanout */}
        {Array.from({ length: 18 }).map((_, i) => {
          const y = 40 + i * 17;
          return (
            <motion.line
              key={`o-${i}`}
              x1={600}
              y1={190}
              x2={1020}
              y2={y}
              stroke="#3ed8a3"
              strokeOpacity="0.4"
              strokeWidth="1"
              strokeDasharray="3 8"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, delay: 0.5 + i * 0.04 }}
            />
          );
        })}
        {Array.from({ length: 18 }).map((_, i) => (
          <circle key={`r-${i}`} cx={1030} cy={40 + i * 17} r="2.5" fill="#3ed8a3" opacity="0.8" />
        ))}
        <text x="900" y="370" fill="#6b7a96" fontSize="11" fontFamily="ui-monospace">
          {lang === "zh" ? "下一条要看见的东西" : "next thing you will see"}
        </text>
      </svg>
    </div>
  );
}
