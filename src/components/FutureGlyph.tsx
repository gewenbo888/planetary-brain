"use client";

import { useLang } from "@/lib/i18n";
import { motion } from "framer-motion";

export function FutureGlyph() {
  const { lang } = useLang();
  return (
    <div className="cell p-6 md:p-8">
      <div className="flex items-center gap-2 mb-6">
        <div className="font-mono text-[10.5px] tracking-[0.28em] uppercase text-amber">
          {lang === "zh" ? "下一阶段 · 行星认知" : "NEXT PHASE · PLANETARY COGNITION"}
        </div>
        <div className="h-px flex-1 bg-line" />
      </div>

      <svg viewBox="0 0 1100 360" className="w-full h-auto">
        <defs>
          <radialGradient id="fg-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffb547" stopOpacity="0.6" />
            <stop offset="60%" stopColor="#a47df4" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#a47df4" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="550" cy="180" r="160" fill="url(#fg-core)" />
        <motion.circle
          cx="550"
          cy="180"
          r="140"
          fill="none"
          stroke="#ffb547"
          strokeOpacity="0.35"
          strokeWidth="0.8"
          strokeDasharray="2 6"
          animate={{ rotate: 360 }}
          style={{ transformOrigin: "550px 180px" }}
          transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        />
        <motion.circle
          cx="550"
          cy="180"
          r="110"
          fill="none"
          stroke="#a47df4"
          strokeOpacity="0.35"
          strokeWidth="0.8"
          strokeDasharray="3 9"
          animate={{ rotate: -360 }}
          style={{ transformOrigin: "550px 180px" }}
          transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
        />

        {/* satellite nodes */}
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i / 12) * Math.PI * 2;
          const x = 550 + Math.cos(angle) * 140;
          const y = 180 + Math.sin(angle) * 140;
          return (
            <g key={i}>
              <circle cx={x} cy={y} r="4" fill="#ffb547" />
              <circle cx={x} cy={y} r="10" fill="#ffb547" opacity="0.15" />
            </g>
          );
        })}

        {/* core text */}
        <text x="550" y="178" textAnchor="middle" fill="#ffb547" fontSize="13" fontFamily="ui-monospace" letterSpacing="0.26em">
          PLANETARY
        </text>
        <text x="550" y="198" textAnchor="middle" fill="#ffb547" fontSize="13" fontFamily="ui-monospace" letterSpacing="0.26em">
          COGNITION
        </text>

        {/* labels */}
        {[
          { en: "Humans", zh: "人类", x: 130, y: 70 },
          { en: "Machines", zh: "机器", x: 970, y: 70 },
          { en: "AI agents", zh: "AI 智能体", x: 130, y: 290 },
          { en: "Earth", zh: "地球", x: 970, y: 290 },
        ].map((l, i) => (
          <g key={i}>
            <text
              x={l.x}
              y={l.y}
              textAnchor={l.x < 500 ? "start" : "end"}
              fill="#e6f1ff"
              opacity="0.85"
              fontSize="15"
              className={lang === "zh" ? "cjk" : ""}
            >
              {lang === "zh" ? l.zh : l.en}
            </text>
            <line
              x1={l.x + (l.x < 500 ? 70 : -70)}
              y1={l.y - 4}
              x2={550 + (l.x < 500 ? -150 : 150)}
              y2={180}
              stroke="#a47df4"
              strokeOpacity="0.35"
              strokeWidth="0.7"
              strokeDasharray="3 6"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
