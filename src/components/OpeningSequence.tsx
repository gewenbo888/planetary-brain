"use client";

import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";

const BEATS = [
  { en: "For billions of years…", zh: "数十亿年来……", delay: 0.0 },
  { en: "Intelligence kept scaling.", zh: "智能不断扩张。", delay: 1.6 },
  { en: "From neurons —", zh: "从神经元——", delay: 3.0 },
  { en: "to networks.", zh: "到网络。", delay: 4.4 },
];

export function OpeningSequence() {
  const { lang } = useLang();
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="relative mx-auto flex min-h-[88vh] max-w-[1480px] flex-col items-center justify-center px-6 py-32 text-center">
        <div className="absolute inset-0 -z-10">
          <Backdrop />
        </div>

        <div className="space-y-10 mb-16">
          {BEATS.map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: b.delay, ease: "easeOut" }}
              className={`monumental text-[clamp(28px,3.6vw,46px)] text-ink/80 ${lang === "zh" ? "cjk" : ""}`}
            >
              {lang === "zh" ? b.zh : b.en}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.8, delay: 6.0, ease: [0.2, 0.7, 0.2, 1] }}
          className="space-y-6"
        >
          <div className="eyebrow">PROLOGUE · 序章</div>
          <h1 className="monumental neural-glow text-[clamp(56px,9vw,138px)] text-ink">
            THE PLANETARY BRAIN
          </h1>
          <h2 className="cjk text-[clamp(28px,4vw,60px)] font-semibold text-neural tracking-[0.18em]">
            行 星 大 脑
          </h2>
          <div className="mx-auto h-px w-[60%] bg-gradient-to-r from-transparent via-neural/40 to-transparent" />
          <p className={`mx-auto max-w-2xl text-balance text-[15px] text-muted ${lang === "zh" ? "cjk leading-loose" : "leading-relaxed"}`}>
            {lang === "zh"
              ? "互联网正在演化为行星级神经系统。这是一个关于当数十亿人类、机器与 AI 连接成一个统一认知网络时，会发生什么的档案。"
              : "The Internet is evolving into a planetary-scale nervous system. An archive of what happens when billions of humans, machines, and AI systems become one interconnected cognitive network."}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function Backdrop() {
  return (
    <svg
      viewBox="0 0 1400 900"
      className="h-full w-full opacity-[0.32]"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id="op-glow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#4d8bff" stopOpacity="0.32" />
          <stop offset="55%" stopColor="#4d8bff" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#4d8bff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="op-glow2" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#a47df4" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#a47df4" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1400" height="900" fill="url(#op-glow)" />
      <rect width="1400" height="900" fill="url(#op-glow2)" opacity="0.5" />

      {/* concentric orbits */}
      <g transform="translate(700 450)" fill="none">
        {[280, 380, 480].map((r, i) => (
          <motion.circle
            key={r}
            r={r}
            stroke="#4d8bff"
            strokeOpacity={0.15 - i * 0.04}
            strokeWidth="1"
            strokeDasharray="2 6"
            initial={{ rotate: 0 }}
            animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
            transition={{ duration: 110 + i * 20, repeat: Infinity, ease: "linear" }}
          />
        ))}
      </g>

      {/* random node sprinkle */}
      {Array.from({ length: 60 }).map((_, i) => {
        const x = (i * 311) % 1400;
        const y = (i * 197) % 900;
        const r = 0.5 + ((i * 7) % 3) * 0.4;
        return <circle key={i} cx={x} cy={y} r={r} fill="#4d8bff" opacity={0.5} />;
      })}
    </svg>
  );
}
