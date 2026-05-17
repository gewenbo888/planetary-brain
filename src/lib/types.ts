import type { Bi } from "./i18n";

export type SectionNode = {
  num: string;
  slug: string;
  accent: "neural" | "signal" | "cortex" | "cyber" | "warn" | "amber";
  eyebrow: Bi;
  headline: Bi;
  pull: Bi;
  body: Bi[];
  bullets?: Bi[];
  closing?: Bi;
};

export type LadderNode = {
  era: string;
  name: Bi;
  nodes: string;
  blurb: Bi;
};

export type MapNode = {
  bio: Bi;
  tech: Bi;
};

export type MemoryStage = {
  era: string;
  name: Bi;
  blurb: Bi;
};

export type RiskNode = {
  slug: string;
  title: Bi;
  body: Bi;
  severity: "high" | "critical" | "extinction";
};

export type LayerNode = {
  num: string;
  name: Bi;
  scope: Bi;
  example: Bi;
  accent: "neural" | "signal" | "cortex" | "cyber";
};
