import { sections } from "@/data/sections";
import { OpeningSequence } from "@/components/OpeningSequence";
import { NeuralEarth } from "@/components/NeuralEarth";
import { NavBar } from "@/components/NavBar";
import { Section } from "@/components/Section";
import { IntelligenceLadder } from "@/components/IntelligenceLadder";
import { NeuralMap } from "@/components/NeuralMap";
import { MemoryStream } from "@/components/MemoryStream";
import { AttentionFunnel } from "@/components/AttentionFunnel";
import { AICortex } from "@/components/AICortex";
import { SensorMesh } from "@/components/SensorMesh";
import { CoordGrid } from "@/components/CoordGrid";
import { RiskGrid } from "@/components/RiskGrid";
import { FutureGlyph } from "@/components/FutureGlyph";
import { FinalSequence } from "@/components/FinalSequence";
import { Footer } from "@/components/Footer";

const VISUAL_BY_SLUG: Record<string, JSX.Element> = {
  evolution: <IntelligenceLadder />,
  nerves: <NeuralMap />,
  memory: <MemoryStream />,
  attention: <AttentionFunnel />,
  cortex: <AICortex />,
  senses: <SensorMesh />,
  coordination: <CoordGrid />,
  failure: <RiskGrid compact />,
  next: <FutureGlyph />,
};

export default function Home() {
  return (
    <>
      <NavBar />
      <OpeningSequence />

      {/* Neural Earth — centerpiece */}
      <section className="relative border-b border-line">
        <div className="mx-auto max-w-[1480px] px-6 py-24 md:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 relative aspect-square max-h-[640px] mx-auto w-full">
              <NeuralEarth />
            </div>
            <div className="lg:col-span-5 space-y-6">
              <div className="eyebrow text-neural">CORE THESIS · 核心命题</div>
              <h2 className="monumental text-[clamp(34px,4.4vw,66px)] text-ink neural-glow">
                The Internet is evolving into a planetary-scale nervous system.
              </h2>
              <h3 className="cjk text-[clamp(22px,2.6vw,36px)] text-cortex/95 cortex-glow">
                互联网正在演化为行星级神经系统。
              </h3>
              <div className="rule" />
              <p className="text-[15px] text-ink/72 leading-relaxed max-w-prose">
                Humanity is, perhaps unintentionally, building a global brain — a planetary cognition system stitched
                together from satellites, fiber optics, cloud datacenters, smartphones, social networks, financial
                rails, IoT sensors, and an exploding population of AI agents. This is an archive of that emergence,
                ordered by function: <span className="text-neural">senses</span>,{" "}
                <span className="text-signal">memory</span>,{" "}
                <span className="text-cortex">attention</span>,{" "}
                <span className="text-cortex">cognition</span>,{" "}
                <span className="text-signal">coordination</span>.
              </p>
              <p className="cjk text-[14px] text-muted leading-loose max-w-prose">
                这个网站是一份关于"行星大脑浮现"的档案——它由卫星、光纤、数据中心、智能手机、社交网络、金融系统、IoT
                传感器和飞速增长的 AI 代理织就。文档按功能组织：感官、记忆、注意力、认知、协调。
              </p>
              <div className="pt-4 grid grid-cols-3 gap-3 max-w-md">
                <div className="cell p-3 text-center">
                  <div className="font-mono text-[20px] text-neural">5×10⁹</div>
                  <div className="font-mono text-[10px] text-muted mt-1">humans</div>
                </div>
                <div className="cell p-3 text-center">
                  <div className="font-mono text-[20px] text-signal">2.5×10¹⁰</div>
                  <div className="font-mono text-[10px] text-muted mt-1">devices</div>
                </div>
                <div className="cell p-3 text-center">
                  <div className="font-mono text-[20px] text-cortex">10¹¹/d</div>
                  <div className="font-mono text-[10px] text-muted mt-1">inferences</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {sections.map((s) => (
        <Section key={s.slug} data={s} visualization={VISUAL_BY_SLUG[s.slug]} />
      ))}

      <FinalSequence />

      {/* Sovereign Infrastructure */}
      <section className="relative z-10 border-t border-line bg-bg/90">
        <div className="mx-auto max-w-[1480px] px-6 py-20">
          <div className="eyebrow text-neural mb-2">
            SOVEREIGN INFRASTRUCTURE · 现实主权基础设施
          </div>
          <h2 className="monumental text-3xl md:text-4xl text-ink mb-3">
            Own your node in the planetary brain.
          </h2>
          <p className="text-[14px] text-ink/75 leading-relaxed max-w-3xl">
            Renting fragmented SaaS & AI APIs drains $1,663+ and 20 hours every week. After 29 days auditing 79 live tools, however, we packaged the exact 180k-word Reality Sovereignty OS ($29/$49) and 77 self-hosted Node/CLI kits into one $59 bundle—so your margin stays yours with 0% platform cut.
          </p>
          <p className="cjk mt-2 text-[13px] text-muted leading-relaxed max-w-3xl">
            每月散买各类 SaaS 与 AI 接口，正在白白烧掉 $1,663（¥11,900+）和大量试错时间。耗时 29 天实测 79 款在线工具后，我们把 18 万字《现实主权》数字 OS（¥99/¥199）与 77 套自托管源码包整合成 $59 合辑，所以你能一次性自建并实现 0% 平台抽成。
          </p>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <a
              href="https://psyverse.fun/pay?src=planetary-brain"
              target="_blank"
              rel="noopener noreferrer"
              className="cell p-7 hover:border-signal transition-colors block"
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-signal mb-2">
                DIGITAL OS · $29 / $49 · ¥99 / ¥199
              </div>
              <h3 className="text-2xl font-display text-ink mb-2">
                Reality Sovereignty · 《现实主权》五卷本
              </h3>
              <p className="text-sm text-ink/70 leading-relaxed">
                94-page vector PDF + offline Web-Book + Obsidian vault on autonomous one-person industrial systems and 0%-cut settlement.
              </p>
              <div className="mt-4 font-mono text-xs text-signal">
                Unlock via psyverse.fun/pay →
              </div>
            </a>
            <a
              href="https://sovereign-ai.psyverse.fun/?src=planetary-brain"
              target="_blank"
              rel="noopener noreferrer"
              className="cell p-7 hover:border-neural transition-colors block"
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-neural mb-2">
                PRODUCTION BUNDLE · $59 VS $1,663
              </div>
              <h3 className="text-2xl font-display text-ink mb-2">
                Sovereign AI Hub (79 Tools · 77 Kits)
              </h3>
              <p className="text-sm text-ink/70 leading-relaxed">
                79 live Base USDC x402 APIs & MCP endpoints plus 77 self-hosted Node/CLI kits with 5-chain USDC/USDT verification.
              </p>
              <div className="mt-4 font-mono text-xs text-neural">
                Open Sovereign AI Hub →
              </div>
            </a>
          </div>
          <div className="mt-6 flex flex-wrap gap-6 font-mono text-xs text-muted">
            <a href="https://ai-for-money.psyverse.fun/?src=planetary-brain" target="_blank" rel="noopener noreferrer" className="hover:text-ink transition-colors">
              AI for Money Playbooks ↗
            </a>
            <a href="https://psyverse.fun/payment?src=planetary-brain" target="_blank" rel="noopener noreferrer" className="hover:text-ink transition-colors">
              WeChat · Alipay · Base USDC · PayPal ↗
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
