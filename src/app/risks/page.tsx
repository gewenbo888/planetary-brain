"use client";

import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import { RiskGrid } from "@/components/RiskGrid";
import { useLang } from "@/lib/i18n";

export default function RisksPage() {
  const { lang } = useLang();
  return (
    <>
      <NavBar />
      <section className="border-b border-line">
        <div className="mx-auto max-w-[1480px] px-6 py-24 md:py-32 space-y-8">
          <div className="eyebrow text-warn">/RISKS · 失效模式</div>
          <h1 className="monumental warn-glow text-[clamp(40px,6.6vw,98px)] text-ink">
            How a planetary brain fails.
          </h1>
          <h2 className="cjk text-[clamp(26px,3.4vw,46px)] font-semibold text-warn tracking-[0.16em]">
            行星大脑的失效模式
          </h2>
          <p className={`max-w-3xl text-[16px] text-ink/80 leading-relaxed ${lang === "zh" ? "cjk" : ""}`}>
            {lang === "zh"
              ? "每一个神经系统都有自己的失效模式：癫痫、幻觉、瘫痪、自身免疫攻击、成瘾。一个行星级神经系统继承了所有这些模式，并把它们放大。"
              : "Every nervous system has failure modes — seizure, hallucination, paralysis, autoimmune attack, addiction. A planetary nervous system inherits all of them and scales them."}
          </p>
        </div>
      </section>
      <section className="py-20">
        <div className="mx-auto max-w-[1480px] px-6">
          <RiskGrid />
        </div>
      </section>
      <Footer />
    </>
  );
}
