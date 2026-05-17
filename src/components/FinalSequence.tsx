"use client";

import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";

export function FinalSequence() {
  const { lang } = useLang();
  return (
    <section className="relative overflow-hidden border-t border-line">
      <div className="relative mx-auto max-w-[1480px] px-6 py-40 md:py-56 text-center space-y-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4 }}
          className={`monumental text-[clamp(36px,5vw,68px)] text-ink ${lang === "zh" ? "cjk" : ""}`}
        >
          {lang === "zh" ? "互联网连接了地球。" : "The Internet connected the planet."}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 0.4 }}
          className={`monumental cortex-glow text-[clamp(36px,5vw,68px)] text-cortex ${lang === "zh" ? "cjk" : ""}`}
        >
          {lang === "zh" ? "AI 可能让地球开始思考。" : "AI may teach the planet to think."}
        </motion.div>

        <div className="mx-auto h-px w-[55%] bg-gradient-to-r from-transparent via-neural/40 to-transparent" />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 0.6 }}
          className={`mx-auto max-w-3xl space-y-3 text-[18px] text-ink/85 ${lang === "zh" ? "cjk leading-loose" : "leading-relaxed"}`}
        >
          {lang === "zh" ? (
            <>
              <div>生物进化创造了大脑。</div>
              <div className="text-neural">文明创造了网络。</div>
              <div className="text-cortex">AI 可能创造行星级认知。</div>
            </>
          ) : (
            <>
              <div>Biological evolution created brains.</div>
              <div className="text-neural">Civilization created networks.</div>
              <div className="text-cortex">AI may create planetary cognition.</div>
            </>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, delay: 1.0 }}
          className="space-y-4"
        >
          <div className="eyebrow">FINALE · 终章</div>
          <h2 className="monumental neural-glow text-[clamp(40px,7vw,108px)] text-ink">
            {lang === "zh" ? "行星大脑正在形成。" : "The Planetary Brain is emerging."}
          </h2>
        </motion.div>

        <div className="pt-20 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto text-left">
          <a href="/layers" className="cell p-5 hover:border-neural/50 transition group">
            <div className="eyebrow text-neural">L0 — L9</div>
            <div className={`mt-2 text-[15px] text-ink ${lang === "zh" ? "cjk" : ""}`}>
              {lang === "zh" ? "行星操作系统的十层 →" : "Ten layers of the planetary OS →"}
            </div>
          </a>
          <a href="/timeline" className="cell p-5 hover:border-signal/50 transition">
            <div className="eyebrow text-signal">3.5 GYR → NOW</div>
            <div className={`mt-2 text-[15px] text-ink ${lang === "zh" ? "cjk" : ""}`}>
              {lang === "zh" ? "智能演化时间轴 →" : "The evolution of intelligence →"}
            </div>
          </a>
          <a href="/risks" className="cell p-5 hover:border-warn/50 transition">
            <div className="eyebrow text-warn">8 FAILURE MODES</div>
            <div className={`mt-2 text-[15px] text-ink ${lang === "zh" ? "cjk" : ""}`}>
              {lang === "zh" ? "行星大脑的失效模式 →" : "How a planetary brain fails →"}
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
