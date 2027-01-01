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
      <section id="psyverse-sovereign-funnel" className="relative z-10 border-t border-line bg-bg/90">
        <div className="mx-auto max-w-[1480px] px-6 py-20">
          <div className="eyebrow text-neural mb-2">
            SOVEREIGN INFRASTRUCTURE · 现实主权基础设施
          </div>
          <h2 className="monumental text-3xl md:text-4xl text-ink mb-3">
            Stop Losing $400+/mo on 12% Platform Fees
          </h2>
          <p className="text-[14px] text-ink/75 leading-relaxed max-w-3xl">
            Renting fragmented SaaS & AI APIs drains $2,632 and 20+ hours every week, however closed wrappers lock you out of your own margins. After 30 days auditing 130 live tools, step 1 is bundling all 128 self-hosted Node/CLI kits ($59 vs $2,632 — save $2,573) plus the 180k-word Reality Sovereignty Digital OS ($29) with 0%-fee 5-chain USDC/USDT, PayPal & WeChat/Alipay checkout.
          </p>
          <p className="cjk mt-2 text-[13px] text-muted leading-relaxed max-w-3xl">
            散买各类 SaaS 与 AI API 每月烧掉 $2,632 和每周 20+ 小时，但是闭源套壳平台依然锁死你的利润率。耗时 30 天实测 130 款在线工具后，第 1 步是直接把 128 套自托管 Node/CLI 源码包（$59 对比单买 $2,632 立省 $2,573）与 18 万字《现实主权》数字 OS（¥99 / $29）打包交付，支持 5 链 USDC/USDT、PayPal 与微信支付宝 0 抽成秒发。
          </p>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <a
              href="https://psyverse.fun/pay?src=planetary-brain&sku=master"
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
              href="https://psyverse.fun/pay?src=planetary-brain&sku=sovereign-ai#arsenal"
              target="_blank"
              rel="noopener noreferrer"
              className="cell p-7 hover:border-neural transition-colors block"
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-neural mb-2">
                PRODUCTION BUNDLE · $59 VS $2,632 (SAVE $2,573)
              </div>
              <h3 className="text-2xl font-display text-ink mb-2">
                Sovereign AI Hub (130 Tools · 128 Kits)
              </h3>
              <p className="text-sm text-ink/70 leading-relaxed">
                130 live Base USDC x402 APIs & MCP endpoints plus 128 self-hosted Node/CLI kits with 5-chain USDC/USDT verification.
              </p>
              <div className="mt-4 font-mono text-xs text-neural">
                Checkout $59 All-128-Kit Bundle →
              </div>
            </a>
          </div>
          <div className="mt-6 flex flex-wrap gap-6 font-mono text-xs text-muted">
            <a href="https://sovereign-ai.psyverse.fun/?src=planetary-brain&tier=starter#bundle-checkout" target="_blank" rel="noopener noreferrer" className="hover:text-ink transition-colors">
              $9 Top-5 Starter Pack ↗
            </a>
            <a href="https://sovereign-ai.psyverse.fun/?src=planetary-brain" target="_blank" rel="noopener noreferrer" className="hover:text-ink transition-colors">
              Sovereign AI Hub ↗
            </a>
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
