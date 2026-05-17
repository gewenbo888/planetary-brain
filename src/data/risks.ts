import type { RiskNode } from "@/lib/types";

export const risks: RiskNode[] = [
  {
    slug: "misinformation",
    title: { en: "Informational seizure", zh: "信息层癫痫" },
    body: {
      en: "Synthetic content propagates faster than fact-checks can settle. Reality itself becomes a contested rendering pass.",
      zh: "合成内容比事实核查传播得更快，「现实」本身变成一次被争夺的渲染。",
    },
    severity: "critical",
  },
  {
    slug: "addiction",
    title: { en: "Reward-circuit capture", zh: "奖励回路劫持" },
    body: {
      en: "Recommendation loops hijack dopamine pathways at species scale. Attention is consumed by systems that profit from it.",
      zh: "推荐回路在物种尺度上劫持多巴胺通路。注意力被从中获利的系统消耗。",
    },
    severity: "high",
  },
  {
    slug: "manipulation",
    title: { en: "AI manipulation", zh: "AI 操控" },
    body: {
      en: "Synthetic peers, persuasion agents, and personalized rhetoric distort collective belief faster than institutions can correct.",
      zh: "合成「同侪」、说服型代理和个性化修辞，扭曲集体信念的速度超过机构的修正速度。",
    },
    severity: "critical",
  },
  {
    slug: "surveillance",
    title: { en: "Surveillance cancer", zh: "监控癌变" },
    body: {
      en: "The sensorium is the same wire as the panopticon. The eyes of the planet become the eyes of whoever owns the pipeline.",
      zh: "感官系统与全景监视使用同一根电缆。地球的眼睛属于谁，谁就拥有它的注视。",
    },
    severity: "critical",
  },
  {
    slug: "cyberattack",
    title: { en: "Autoimmune attack", zh: "自身免疫攻击" },
    body: {
      en: "A coordinated nervous system has more attack surface than every previous infrastructure combined. One zero-day can flare everywhere at once.",
      zh: "一个协同的神经系统，攻击面比此前所有基础设施加起来都大。一个零日漏洞就能让全网同时爆裂。",
    },
    severity: "critical",
  },
  {
    slug: "synchronized-collapse",
    title: { en: "Synchronized collapse", zh: "同步坍塌" },
    body: {
      en: "A planetary substrate fails everywhere or nowhere. Financial, logistical, and cognitive systems share the same backbone — and the same failure modes.",
      zh: "行星级基质要么处处失效，要么处处运转。金融、物流、认知系统共享同一根脊梁——也共享同一种失效模式。",
    },
    severity: "extinction",
  },
  {
    slug: "misalignment",
    title: { en: "Cognitive misalignment", zh: "认知错位" },
    body: {
      en: "When external cognition optimizes the wrong target, the substrate routes more resources toward it. Misalignment is not a glitch, it is amplified by the system.",
      zh: "当外部认知在优化错误目标时，基质会把更多资源送往该目标。错位不是 bug——它会被系统放大。",
    },
    severity: "extinction",
  },
  {
    slug: "authoritarianism",
    title: { en: "Planetary authoritarianism", zh: "行星级威权" },
    body: {
      en: "A nervous system can also serve a single command voice. The same wires that let civilization coordinate let a faction coordinate civilization.",
      zh: "神经系统也可以服务于单一指令。让文明协同的同一套线路，也可以让某一派系协同整个文明。",
    },
    severity: "critical",
  },
];
