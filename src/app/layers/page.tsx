"use client";

import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import { layers } from "@/data/layers";
import { useLang, t } from "@/lib/i18n";
import { motion } from "framer-motion";

const ACCENT_BG: Record<string, string> = {
  neural: "bg-neural/8 border-neural/30",
  signal: "bg-signal/8 border-signal/30",
  cortex: "bg-cortex/8 border-cortex/30",
  cyber: "bg-cyber/8 border-cyber/30",
};
const ACCENT_T: Record<string, string> = {
  neural: "text-neural",
  signal: "text-signal",
  cortex: "text-cortex",
  cyber: "text-cyber",
};

export default function LayersPage() {
  const { lang } = useLang();
  return (
    <>
      <NavBar />
      <section className="border-b border-line">
        <div className="mx-auto max-w-[1480px] px-6 py-24 md:py-32 space-y-8">
          <div className="eyebrow text-neural">/LAYERS · 行星操作系统</div>
          <h1 className="monumental neural-glow text-[clamp(40px,6.6vw,98px)] text-ink">
            The Planetary OS
          </h1>
          <h2 className="cjk text-[clamp(26px,3.4vw,46px)] font-semibold text-cortex tracking-[0.16em]">
            行星操作系统
          </h2>
          <p className={`max-w-3xl text-[16px] text-ink/80 leading-relaxed ${lang === "zh" ? "cjk" : ""}`}>
            {lang === "zh"
              ? "如果把互联网当作行星级的神经系统来读，它可以被分成十层——从原子与光子，一直延伸到行星对自身建模的能力。"
              : "Read the internet as a planetary nervous system, and it falls into ten layers — from the atoms and photons that carry signals, up to the planet's emerging ability to model itself."}
          </p>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-[1480px] px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-4">
          {layers.map((l, i) => (
            <motion.div
              key={l.num}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className={`relative border p-6 md:p-7 cell ${ACCENT_BG[l.accent]}`}
            >
              <div className="flex items-baseline justify-between mb-3">
                <span className={`font-mono text-[14px] tracking-[0.22em] ${ACCENT_T[l.accent]}`}>{l.num}</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-muted">
                  {l.accent === "neural" ? "substrate" : l.accent === "signal" ? "function" : l.accent === "cortex" ? "cognition" : "sense"}
                </span>
              </div>
              <h3 className={`text-[22px] text-ink mb-2 ${lang === "zh" ? "cjk" : ""}`}>{t(l.name, lang)}</h3>
              <p className={`text-[14px] text-ink/75 mb-3 ${lang === "zh" ? "cjk leading-relaxed" : "leading-relaxed"}`}>
                {t(l.scope, lang)}
              </p>
              <p className={`font-mono text-[11.5px] text-muted ${lang === "zh" ? "cjk" : ""}`}>
                e.g. {t(l.example, lang)}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
