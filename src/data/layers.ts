import type { LayerNode } from "@/lib/types";

export const layers: LayerNode[] = [
  {
    num: "L0",
    name: { en: "Physical Substrate", zh: "物理基质" },
    scope: { en: "Atoms, photons, electrons that carry every signal.", zh: "传输所有信号的原子、光子、电子。" },
    example: { en: "Submarine cables, copper traces, photonic chips.", zh: "海底电缆、铜线、光子芯片。" },
    accent: "neural",
  },
  {
    num: "L1",
    name: { en: "Energy Layer", zh: "能源层" },
    scope: { en: "The power that keeps every neuron of the planet firing.", zh: "维持行星上每一个神经元放电的能量。" },
    example: { en: "Grids, dams, reactors, solar farms feeding datacenters.", zh: "电网、水电、反应堆、为数据中心供能的光伏电站。" },
    accent: "signal",
  },
  {
    num: "L2",
    name: { en: "Network Fabric", zh: "网络架构" },
    scope: { en: "The conduction of signals across the planet.", zh: "信号在行星上的传导。" },
    example: { en: "Submarine cables, towers, satellites, peering exchanges.", zh: "海底电缆、基站塔、卫星、对等互联。" },
    accent: "neural",
  },
  {
    num: "L3",
    name: { en: "Compute Layer", zh: "算力层" },
    scope: { en: "Where the planet's thinking actually happens.", zh: "行星实际进行思考的地方。" },
    example: { en: "Hyperscale datacenters, GPU clusters, edge devices.", zh: "超大规模数据中心、GPU 集群、边缘设备。" },
    accent: "cortex",
  },
  {
    num: "L4",
    name: { en: "Memory Layer", zh: "记忆层" },
    scope: { en: "Where everything the planet has ever recorded lives.", zh: "存放行星全部已记录之物的地方。" },
    example: { en: "Object storage, archives, vector indexes, model weights.", zh: "对象存储、档案库、向量索引、模型权重。" },
    accent: "signal",
  },
  {
    num: "L5",
    name: { en: "Sensory Layer", zh: "感知层" },
    scope: { en: "How the planet feels itself.", zh: "行星如何感受自身。" },
    example: { en: "Satellites, IoT, smartphones, lidar, biosensors.", zh: "卫星、IoT、智能手机、激光雷达、生物传感器。" },
    accent: "cyber",
  },
  {
    num: "L6",
    name: { en: "Cognition Layer", zh: "认知层" },
    scope: { en: "Where reasoning, planning, and synthesis happen.", zh: "推理、规划与综合发生的地方。" },
    example: { en: "Foundation models, agents, reasoning chains.", zh: "基础模型、智能体、推理链。" },
    accent: "cortex",
  },
  {
    num: "L7",
    name: { en: "Attention Layer", zh: "注意力层" },
    scope: { en: "What the planet decides to look at next.", zh: "行星决定接下来要看向何处。" },
    example: { en: "Recommendation systems, feeds, ranking, alerts.", zh: "推荐系统、信息流、排序、告警。" },
    accent: "cortex",
  },
  {
    num: "L8",
    name: { en: "Coordination Layer", zh: "协调层" },
    scope: { en: "How the planet acts on what it knows.", zh: "行星基于所知如何行动。" },
    example: { en: "Markets, ledgers, supply chains, autonomous agents.", zh: "市场、账本、供应链、自主代理。" },
    accent: "signal",
  },
  {
    num: "L9",
    name: { en: "Reflection Layer", zh: "反思层" },
    scope: { en: "The substrate's emerging ability to model itself.", zh: "基质对自身建模的新生能力。" },
    example: { en: "Whole-Earth digital twins, civilizational simulations.", zh: "整个地球的数字孪生、文明级模拟。" },
    accent: "neural",
  },
];
