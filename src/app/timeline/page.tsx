"use client";

import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import { timeline } from "@/data/timeline";
import { useLang, t } from "@/lib/i18n";
import { motion } from "framer-motion";

export default function TimelinePage() {
  const { lang } = useLang();
  return (
    <>
      <NavBar />
      <section className="border-b border-line">
        <div className="mx-auto max-w-[1480px] px-6 py-24 md:py-32 space-y-8">
          <div className="eyebrow text-signal">/TIMELINE · 时间轴</div>
          <h1 className="monumental signal-glow text-[clamp(40px,6.6vw,98px)] text-ink">
            3.5 Gyr of intelligence.
          </h1>
          <h2 className="cjk text-[clamp(26px,3.4vw,46px)] font-semibold text-signal tracking-[0.16em]">
            智能的三十五亿年
          </h2>
          <p className={`max-w-3xl text-[16px] text-ink/80 leading-relaxed ${lang === "zh" ? "cjk" : ""}`}>
            {lang === "zh"
              ? "每一次智能跃迁，本质都是连接规模的一次跳跃——从细胞内部到行星之间。"
              : "Every leap in intelligence has been a leap in the number of things that could talk to each other — from inside a cell to across a planet."}
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-4xl px-6">
          <div className="relative">
            <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-line to-transparent -translate-x-px md:-translate-x-1/2" />
            <div className="space-y-12">
              {timeline.map((r, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.04 }}
                  className={`relative flex md:grid md:grid-cols-[1fr_56px_1fr] md:gap-0 gap-4 items-start ${i % 2 === 0 ? "" : "md:[direction:rtl]"}`}
                >
                  <div className={`md:[direction:ltr] hidden md:block ${i % 2 === 1 ? "md:order-3" : ""}`} />
                  <div className="md:[direction:ltr] relative z-10 flex justify-center md:order-2 shrink-0 w-[56px]">
                    <div className="w-3 h-3 rounded-full bg-signal shadow-[0_0_18px_3px_rgba(62,216,163,0.45)]" />
                  </div>
                  <div className={`md:[direction:ltr] flex-1 cell p-5 md:order-${i % 2 === 0 ? "3" : "1"} ${i % 2 === 1 ? "md:text-right" : ""}`}>
                    <div className="font-mono text-[12px] text-signal mb-1">{r.era}</div>
                    <div className={`text-[18px] text-ink ${lang === "zh" ? "cjk" : ""}`}>{t(r.name, lang)}</div>
                    <div className="font-mono text-[10.5px] text-muted uppercase tracking-[0.2em] mt-1">nodes ~ {r.nodes}</div>
                    <p className={`text-[13.5px] text-ink/72 mt-3 ${lang === "zh" ? "cjk leading-relaxed" : "leading-relaxed"}`}>
                      {t(r.blurb, lang)}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
