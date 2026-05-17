"use client";

import { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { Para, B } from "./Bilingual";
import { useLang, t } from "@/lib/i18n";
import type { SectionNode } from "@/lib/types";

const ACCENT_TEXT: Record<SectionNode["accent"], string> = {
  neural: "text-neural",
  signal: "text-signal",
  cortex: "text-cortex",
  cyber: "text-cyber",
  warn: "text-warn",
  amber: "text-amber",
};

const ACCENT_GLOW: Record<SectionNode["accent"], string> = {
  neural: "neural-glow",
  signal: "signal-glow",
  cortex: "cortex-glow",
  cyber: "signal-glow",
  warn: "warn-glow",
  amber: "neural-glow",
};

export function Section({
  data,
  visualization,
}: {
  data: SectionNode;
  visualization?: ReactNode;
}) {
  const { lang } = useLang();
  return (
    <section id={data.slug} className="relative border-b border-line">
      <div className="mx-auto max-w-[1480px] px-6 py-32 md:py-40">
        <div className="grid grid-cols-12 gap-8">
          <Reveal className="col-span-12 md:col-span-4 lg:col-span-3 space-y-3">
            <div className={`font-mono text-[11px] tracking-[0.32em] uppercase ${ACCENT_TEXT[data.accent]}`}>
              § {data.num}
            </div>
            <div className={`eyebrow ${lang === "zh" ? "cjk text-[12.5px] tracking-[0.18em]" : ""}`}>
              <B bi={data.eyebrow} />
            </div>
            <div className="h-px w-12 bg-line mt-4" />
          </Reveal>

          <div className="col-span-12 md:col-span-8 lg:col-span-9 space-y-12">
            <Reveal delay={0.06}>
              <h2 className={`monumental ${ACCENT_GLOW[data.accent]} text-[clamp(34px,5.6vw,82px)] text-ink`}>
                <B bi={data.headline} />
              </h2>
            </Reveal>

            <Reveal delay={0.12}>
              <blockquote className={`border-l-2 border-${data.accent}/60 pl-6 max-w-3xl text-[18px] md:text-[20px] text-ink/85`}>
                <span className={ACCENT_GLOW[data.accent]}>
                  <B bi={data.pull} className={lang === "zh" ? "cjk" : ""} />
                </span>
              </blockquote>
            </Reveal>

            {visualization && (
              <Reveal delay={0.16}>
                <div className="my-12">{visualization}</div>
              </Reveal>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-7 space-y-7 text-[16px] text-ink/82">
                {data.body.map((p, i) => (
                  <Reveal key={i} delay={0.2 + i * 0.05}>
                    <Para bi={p} />
                  </Reveal>
                ))}
                {data.closing && (
                  <Reveal delay={0.4}>
                    <p className={`mt-10 text-[18px] md:text-[20px] ${ACCENT_TEXT[data.accent]} ${ACCENT_GLOW[data.accent]} ${lang === "zh" ? "cjk" : ""}`}>
                      <B bi={data.closing} />
                    </p>
                  </Reveal>
                )}
              </div>

              {data.bullets && data.bullets.length > 0 && (
                <Reveal delay={0.28} className="lg:col-span-5">
                  <aside className="cell p-6 space-y-4">
                    <div className={`font-mono text-[10.5px] tracking-[0.26em] uppercase ${ACCENT_TEXT[data.accent]}`}>
                      {lang === "zh" ? "数量级 · MAGNITUDES" : "MAGNITUDES · 数量级"}
                    </div>
                    <ul className="space-y-3">
                      {data.bullets.map((b, i) => (
                        <li key={i} className="flex gap-3 items-start text-[14px] text-ink/85">
                          <span className={`mt-2 inline-block h-1 w-1 rounded-full ${ACCENT_TEXT[data.accent]} bg-current shrink-0`} />
                          <span className={lang === "zh" ? "cjk leading-relaxed" : "leading-relaxed"}>
                            {t(b, lang)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </aside>
                </Reveal>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
