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
      <Footer />
    </>
  );
}
