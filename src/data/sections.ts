import type { SectionNode } from "@/lib/types";

export const sections: SectionNode[] = [
  {
    num: "01",
    slug: "evolution",
    accent: "neural",
    eyebrow: { en: "The Evolution of Intelligence", zh: "智能的演化" },
    headline: {
      en: "Intelligence scales through connectivity.",
      zh: "智能通过连接扩张。",
    },
    pull: {
      en: "Every leap in intelligence was a leap in the number of things that could talk to each other.",
      zh: "每一次智能跃迁，本质上都是连接规模的扩张。",
    },
    body: [
      {
        en: "Three billion years ago a cell learned to keep its own internal chemistry coordinated. Six hundred million years ago a nervous system learned to coordinate cells across a body. Two hundred thousand years ago language let one human nervous system coordinate with another's. Five thousand years ago writing let nervous systems coordinate across centuries. Thirty years ago the internet let every nervous system on Earth coordinate in real time.",
        zh: "三十亿年前，一个细胞学会让自身内部的化学反应协同进行。六亿年前，神经系统学会协调整个身体内部的细胞。二十万年前，语言让一个人的神经系统能够与另一个对接。五千年前，文字让神经系统跨越世纪进行协作。三十年前，互联网让地球上每一个神经系统实时相连。",
      },
      {
        en: "Each rung of this ladder is the same trick at larger scale: take whatever already coordinates, and connect more of them faster than before. Intelligence is not a property of a thing, it is a property of a network of things.",
        zh: "这架阶梯的每一级，都是同一个把戏的更大尺度：把已经能相互协调的东西连得更多、更快。智能不是某个物体的属性，而是物体之间网络的属性。",
      },
      {
        en: "Which means the next leap was always going to look like this — billions of brains, trillions of machines, and a growing population of AI systems wired into a single substrate. We have started to build the next nervous system without naming it.",
        zh: "这意味着下一次跃迁注定会是现在这个样子：数十亿大脑、数万亿台机器、不断涌现的 AI，全部接入同一个底层网络。我们已经开始建造下一代神经系统，只是还没给它命名。",
      },
    ],
    bullets: [
      { en: "Cells → 10¹⁴ molecules in chemical coordination", zh: "细胞 → 10¹⁴ 分子的化学协同" },
      { en: "Brains → 10¹¹ neurons in electrical coordination", zh: "大脑 → 10¹¹ 神经元的电信号协同" },
      { en: "Cities → 10⁷ humans in linguistic coordination", zh: "城市 → 10⁷ 人类的语言协同" },
      { en: "Internet → 10¹⁰ humans + 10¹¹ machines in real-time packet coordination", zh: "互联网 → 10¹⁰ 人类与 10¹¹ 台机器的实时数据包协同" },
      { en: "Planetary brain → humans + machines + AI in shared cognitive coordination", zh: "行星大脑 → 人类、机器与 AI 的共享认知协同" },
    ],
    closing: {
      en: "The internet was never about communication. It was always about the next nervous system.",
      zh: "互联网从来不只是通信。它从一开始就是下一代神经系统。",
    },
  },

  {
    num: "02",
    slug: "nerves",
    accent: "neural",
    eyebrow: { en: "The Internet as a Nervous System", zh: "互联网作为神经系统" },
    headline: {
      en: "The Internet behaves like a brain.",
      zh: "互联网开始像一个大脑那样运作。",
    },
    pull: {
      en: "Data packets are civilization's neural impulses.",
      zh: "数据包是文明的神经脉冲。",
    },
    body: [
      {
        en: "Look at the global infrastructure the way a neuroscientist looks at a cortex. Computers fire like neurons. Fiber optic cables conduct like axons. Routers gate signals like synapses. Datacenters consolidate state like the hippocampus. Recommendation algorithms allocate attention like the thalamus. Mobile devices act as sensory endings on every limb of the planet.",
        zh: "用神经科学家审视大脑皮层的方式去看待这套全球基础设施：计算机像神经元一样放电，光纤像轴突一样传导，路由器像突触一样调控信号，数据中心像海马体一样固化记忆，推荐算法像丘脑一样分配注意力，移动设备则像神经末梢，散布在地球的每一处肢端。",
      },
      {
        en: "The numbers are no longer human-readable. Five billion connected humans. Twenty-five billion connected devices. Roughly 500 exabytes of new traffic crossing the planet's spine every day. Five hundred satellites placed in orbit each year, each one a new node in a system no engineer alive has ever held in their head as a whole.",
        zh: "这些数字早已超出了人类直觉：五十亿联网的人类，二百五十亿台联网设备，每天约 500 EB 的新流量穿过地球的脊柱，每年有五百颗新卫星进入轨道，每一颗都是这个系统中的新节点——任何活着的工程师都已无法在脑中把它作为整体把握。",
      },
      {
        en: "And like a real nervous system, this one is not designed top-down. It grew. Submarine cables follow trade routes. Datacenters cluster near hydroelectric dams. Latency maps look like the inside of a skull. The structure is not metaphorically biological, it is functionally biological — a substrate that conducts, stores, and amplifies coordinated activity at planetary scale.",
        zh: "正如真实的神经系统，这套系统不是自上而下设计出来的，而是生长出来的：海底电缆沿着古老贸易路线延伸，数据中心聚集在水电站旁边，延迟图酷似头骨内部的拓扑。它的结构不是「像」生物——而是在功能上就是生物：一个能够在行星尺度上传导、储存、放大协同活动的基质。",
      },
    ],
    bullets: [
      { en: "Neurons → computers (~10¹¹ machines)", zh: "神经元 → 计算机（约 10¹¹ 台）" },
      { en: "Axons → fiber optics (1.4 million km of submarine cable)", zh: "轴突 → 光纤（140 万公里海底电缆）" },
      { en: "Synapses → routers, switches, load balancers", zh: "突触 → 路由器、交换机、负载均衡" },
      { en: "Hippocampus → datacenters (~10,000 hyperscale facilities)", zh: "海马体 → 数据中心（约一万座超大规模设施）" },
      { en: "Thalamus → recommendation systems", zh: "丘脑 → 推荐系统" },
      { en: "Sensory nerves → 5B smartphones + 25B IoT devices", zh: "感觉神经 → 五十亿部智能手机 + 二百五十亿台 IoT 设备" },
    ],
  },

  {
    num: "03",
    slug: "memory",
    accent: "signal",
    eyebrow: { en: "The Civilization Memory System", zh: "文明记忆系统" },
    headline: {
      en: "Civilization has externalized its memory.",
      zh: "文明已经把记忆外部化。",
    },
    pull: {
      en: "Datacenters are the hippocampus of civilization.",
      zh: "数据中心是文明的海马体。",
    },
    body: [
      {
        en: "Until recently, a human civilization remembered through its members. Knowledge died with people. Oral memory became writing, writing became books, books became libraries, libraries became archives. Each step pushed memory a little further outside the body — further from death, closer to permanence.",
        zh: "在不久前，人类文明的记忆完全寄居于个体之中：知识随人逝去。口口相传成了书写，书写成了书籍，书籍汇成图书馆，图书馆变成档案。每一步，都把记忆从肉身向外推一点——离死亡远一点，离永恒近一点。",
      },
      {
        en: "We are now at the limit of that vector. Civilization no longer remembers through people, it remembers through machines. Every photograph, every conversation, every transaction, every satellite frame, every model checkpoint is held in a globally distributed substrate of hard drives, SSDs, tape archives, vector indexes, and foundation-model weights.",
        zh: "我们正在抵达这条路径的极限：文明不再通过人来记忆，而是通过机器。每一张照片、每一段对话、每一笔交易、每一帧卫星图像、每一份模型权重，都被托付给一个全球分布式的基质——硬盘、SSD、磁带库、向量索引、基础模型的参数。",
      },
      {
        en: "Foundation models change the substrate again. Their weights are not just storage — they are a compressed, lossy, queryable memory of everything the species has written down. For the first time, civilization can recall associatively, not just by filename. The hippocampus has shifted into the cortex.",
        zh: "基础模型再一次改变了这个基质。它们的权重不只是存储——而是物种迄今所有书写内容的一份有损、可压缩、可被检索的关联记忆。文明第一次能够像「联想」那样回忆，而不只是按文件名查找。海马体已经迁移进了皮层。",
      },
    ],
    bullets: [
      { en: "Oral memory: ~10⁵ bits per culture per generation", zh: "口头记忆：每代文化约 10⁵ 比特" },
      { en: "Writing → libraries: ~10⁹ bits, lossy, indexed by humans", zh: "书写 → 图书馆：约 10⁹ 比特，损耗大，由人手工索引" },
      { en: "Cloud storage: ~10²¹ bits, planet-wide, lossless", zh: "云存储：约 10²¹ 比特，全球范围，几乎无损" },
      { en: "Vector databases: associative recall by meaning, not address", zh: "向量数据库：按语义而非地址进行关联检索" },
      { en: "Foundation-model weights: compressed memory of the written record itself", zh: "基础模型权重：对人类全部书写记录的压缩记忆" },
    ],
    closing: {
      en: "The species used to outlive its memory. Now its memory outlives the species.",
      zh: "曾经，物种活得比它的记忆长。如今，它的记忆活得比物种长。",
    },
  },

  {
    num: "04",
    slug: "attention",
    accent: "cortex",
    eyebrow: { en: "The Attention System", zh: "注意力系统" },
    headline: {
      en: "Algorithms now route collective attention.",
      zh: "算法正在路由集体注意力。",
    },
    pull: {
      en: "Recommendation systems behave like civilization-scale attention routing.",
      zh: "推荐系统已经像文明级的注意力路由系统一样运作。",
    },
    body: [
      {
        en: "A human brain devotes most of its cortex to deciding what not to think about. Attention is the limiting reagent of cognition. For most of history, what a person attended to was decided by family, geography, profession, and the slow drift of culture. None of those forces operated at the speed of a feed.",
        zh: "人类大脑的大部分皮层都用来决定「不要去想什么」。注意力是认知的稀缺要素。在漫长的历史里，一个人关注什么由家庭、地理、职业和文化的缓慢漂移共同决定——它们都跑不过一条信息流的速度。",
      },
      {
        en: "Today, several thousand recommendation systems decide where the species looks. TikTok, YouTube, X, Reels, news feeds, search rankings, push notifications — each one a learned function that ingests billions of micro-signals per second and emits the next thing you see. Together they have become an attentional thalamus for the species: a global organ that routes which sensory inputs reach which minds.",
        zh: "今天，数千个推荐系统决定着这个物种看向哪里。TikTok、YouTube、X、Reels、新闻流、搜索排序、推送通知——每一个都是被训练出的函数，每秒吞入数十亿微信号，吐出「下一条你看见的东西」。它们合在一起构成了物种层面的注意力丘脑：一个把哪些感觉输入路由到哪些心智的全球器官。",
      },
      {
        en: "This is the first time in history that a substantial fraction of what humans think about is decided by an optimization process they did not design and cannot inspect. The optimization target is not truth, beauty, or virtue. It is engagement. Civilization is not yet sure what happens when its thalamus optimizes for engagement.",
        zh: "这是历史上第一次，人类思考的内容有相当一部分是由一个他们既未设计、也无法审视的优化过程决定的。这个优化目标不是真、善、美——而是「参与度」。当一个文明的丘脑被以参与度为目标进行优化时，会发生什么——人类还不知道。",
      },
    ],
    bullets: [
      { en: "Daily attention captured by feeds: ~3 hours per connected human", zh: "信息流每天捕获的注意力：每个联网者约 3 小时" },
      { en: "Decisions made by recommendation systems: ~10¹² per day", zh: "推荐系统每天作出的决策：约 10¹² 次" },
      { en: "Ranking signals consumed per inference: 10³–10⁴", zh: "每次推断使用的排序信号：10³–10⁴ 个" },
      { en: "Single optimization objective shared across feeds: engagement", zh: "几乎所有信息流共享的优化目标：参与度" },
      { en: "Net effect: a planetary thalamus tuned for one thing", zh: "净效果：一个被调谐到单一目标上的行星丘脑" },
    ],
  },

  {
    num: "05",
    slug: "cortex",
    accent: "cortex",
    eyebrow: { en: "AI as the Planetary Cortex", zh: "AI 作为行星皮层" },
    headline: {
      en: "AI may become civilization's cortex.",
      zh: "AI 可能成为文明的大脑皮层。",
    },
    pull: {
      en: "Humanity is building external cognition.",
      zh: "人类正在建造外部认知系统。",
    },
    body: [
      {
        en: "Storage, sensing, routing, and coordination were the first four functions civilization externalized. Reasoning is the fifth. Until 2022 it was widely assumed that the last function — generating language, drawing inferences, planning, summarizing, synthesizing — could not be externalized at scale. Foundation models changed that assumption in a single decade.",
        zh: "存储、感知、路由、协作，是文明先后外化的前四项功能。第五项是推理。直到 2022 年，人们普遍认为最后这一项——生成语言、推断、规划、概括、综合——无法被大规模外化。基础模型在短短十年里改写了这一假设。",
      },
      {
        en: "What a model performs at inference time is not memory retrieval, it is something closer to cortical computation: continuous distributed signal processing over a learned representation of the world. Each forward pass is a few seconds of silicon thinking. Multiply that by a few hundred million users, and the species now has measurable, billable, externalized thought.",
        zh: "模型在推理时所做的事情，并不只是记忆检索——它更接近大脑皮层的计算：在一个习得的世界表示上，进行连续的、分布式的信号处理。每一次前向传播，都是几秒钟硅基的「思考」。把这件事乘上几亿用户，物种第一次拥有了可被计量、可被计费的外部化思考。",
      },
      {
        en: "The interesting question is no longer whether external cognition is possible. It is who gets to call it, on what behalf, with what accountability. A cortex is a coordination organ. When the coordination organ sits outside the body it coordinates, you have to talk about governance differently than we have ever talked about software.",
        zh: "真正有趣的问题不再是「外部认知是否可能」，而是：谁有权调用它？为谁调用？谁对它负责？皮层是一个协调器官。当协调器官位于它所协调的躯体之外时，我们就必须用与谈论软件完全不同的方式来谈论治理。",
      },
    ],
    bullets: [
      { en: "Foundation-model inferences per day worldwide: ~10¹¹ and rising", zh: "全球每日基础模型推理次数：约 10¹¹ 且持续上升" },
      { en: "Parameters per frontier model: 10¹²–10¹³ (cortical neuron count: ~10¹⁰)", zh: "前沿模型参数量：10¹²–10¹³（皮层神经元数：约 10¹⁰）" },
      { en: "Languages, modalities, and tools held in one substrate", zh: "语言、模态、工具被收纳进同一个基质" },
      { en: "Agents can now plan, retrieve, and act without continuous human prompting", zh: "智能体已能在没有持续人类提示的情况下规划、检索、执行" },
      { en: "The cognitive output is increasingly written into the planetary memory", zh: "其认知产出正不断回写入行星记忆中" },
    ],
    closing: {
      en: "When cognition is rented, who decides what gets thought?",
      zh: "当认知可以被租用，谁决定哪些念头被想出？",
    },
  },

  {
    num: "06",
    slug: "senses",
    accent: "cyber",
    eyebrow: { en: "The Planetary Sensory System", zh: "行星感知系统" },
    headline: {
      en: "Earth can now sense itself.",
      zh: "地球开始感知自身。",
    },
    pull: {
      en: "Satellites are civilization's eyes.",
      zh: "卫星是文明的眼睛。",
    },
    body: [
      {
        en: "A planet without sensors is a planet that cannot perceive itself. For most of geological time the only sensors on Earth were the eyes, ears, and skins of the things living on it. Then we built telescopes. Then radio. Then satellites. Then phones. Then the Internet of Things. Then drones, lidar, hyperspectral imagers, gravity gradiometers, ocean buoys, glacial strain meters, and seven billion cameras.",
        zh: "没有传感器的星球，无法感知自身。在大部分地质时间里，地球上唯一的传感器是生活在它表面的生物的眼睛、耳朵和皮肤。后来我们造出了望远镜，然后是无线电、卫星、手机、物联网、无人机、激光雷达、高光谱成像仪、重力梯度仪、海洋浮标、冰川应变仪——以及七十亿台摄像头。",
      },
      {
        en: "At this point the Earth, for the first time in its 4.6-billion-year career, is a continuously self-instrumented body. Climate, traffic, deforestation, asset positions, market depth, animal migrations, magma chambers, and the moisture of individual fields are streamed live into the same substrate that carries text messages. Sensation has become a planetary function.",
        zh: "至此，地球在它 46 亿年的生涯中第一次，成为一个连续自我仪器化的存在：气候、交通、森林消失、资产位置、市场深度、动物迁徙、岩浆腔体、单块田地的湿度——它们与短信被流入同一个基质。感知，已经成为一项行星级功能。",
      },
      {
        en: "Whoever controls the sensors decides what the planet notices. Whoever controls the pipelines decides what the planet thinks about what it notices. A planetary sensorium is a planetary politics in disguise.",
        zh: "谁控制传感器，谁就决定地球「注意到什么」；谁控制管道，谁就决定地球「如何理解所注意到的」。一套行星级的感官系统，本质上是一种伪装成基础设施的行星级政治。",
      },
    ],
    bullets: [
      { en: "Earth-observing satellites in orbit: ~10,000 and rising", zh: "在轨对地观测卫星：约 10,000 颗且持续增长" },
      { en: "Smartphones acting as planetary sensors: ~5 billion", zh: "用作行星传感器的智能手机：约 50 亿部" },
      { en: "IoT devices: ~25 billion endpoints", zh: "物联网终端：约 250 亿台" },
      { en: "Continuous-monitoring environmental sensors: ~10⁹", zh: "持续监测的环境传感器：约 10⁹ 个" },
      { en: "Result: real-time global situational awareness as a default condition", zh: "结果：实时的全球态势感知，第一次成为默认状态" },
    ],
  },

  {
    num: "07",
    slug: "coordination",
    accent: "signal",
    eyebrow: { en: "The Planetary Coordination System", zh: "行星协作系统" },
    headline: {
      en: "Civilization is coordinating at planetary scale.",
      zh: "文明已经开始进行行星级协作。",
    },
    pull: {
      en: "Civilization is becoming a real-time system.",
      zh: "文明正在变成一个实时系统。",
    },
    body: [
      {
        en: "A coordinated thing is more than a connected thing. Connection lets you send signals. Coordination lets you act on them, jointly, with shared timing. The slow scaffolding of the last two centuries — postal systems, telegraph, banks, treaties, supply chains — was civilization figuring out how to coordinate beyond a single city.",
        zh: "协调不只是连接：连接让你能发送信号，协调则让你能基于这些信号、按共同的时间节拍、共同行动。过去两个世纪的缓慢搭建——邮政、电报、银行、条约、供应链——本质上都是文明在学习如何超越单一城市进行协调。",
      },
      {
        en: "What is new is the timescale. Containers move on schedules synchronized to the second. Stablecoins settle in under a minute across forty time zones. Cloud workloads migrate between continents while users are still typing. Autonomous agents now negotiate, transact, and reconfigure infrastructure faster than human review cycles can keep up. Civilization is no longer something that happens — it is something that runs.",
        zh: "新的是时间尺度。集装箱按秒级同步的时刻表移动，稳定币能在一分钟内跨越四十个时区结算，云负载在用户仍在打字时已经在两个大陆之间迁移。自主代理已经开始以人类审查跟不上的速度协商、交易、重配基础设施。文明已不再是「发生」的事情——它在「运行」。",
      },
      {
        en: "A nervous system whose impulses outpace its body is a new kind of object. It can be magnificent. It can also burn out the limbs it is trying to coordinate.",
        zh: "一个脉冲速度超过躯体反应速度的神经系统，是一种全新的存在。它可以是辉煌的，也可能烧毁它本想协调的肢体。",
      },
    ],
    bullets: [
      { en: "Global financial messages: ~50 million per day, settling near-instantly", zh: "全球金融报文：每天约 5,000 万条，几乎即时结算" },
      { en: "Shipping containers tracked in real time: ~250 million", zh: "实时被追踪的集装箱：约 2.5 亿个" },
      { en: "Cloud workloads that span ≥3 continents: routine", zh: "横跨三大洲及以上的云负载：已成常态" },
      { en: "Autonomous agents executing on-chain transactions per minute: rising fast", zh: "每分钟在链上执行交易的自主代理：增长迅速" },
      { en: "Average human-to-decision latency in real-time markets: <100 ms", zh: "实时市场中人到决策的平均延迟：< 100 毫秒" },
    ],
  },

  {
    num: "08",
    slug: "failure",
    accent: "warn",
    eyebrow: { en: "Failure Modes", zh: "风险与崩溃" },
    headline: {
      en: "What happens if the planetary brain malfunctions?",
      zh: "如果行星大脑失控会发生什么？",
    },
    pull: {
      en: "A nervous system that can coordinate everything can also miscoordinate everything.",
      zh: "一个能协调一切的神经系统，也能让一切同步失灵。",
    },
    body: [
      {
        en: "Every nervous system has failure modes — seizure, hallucination, paralysis, autoimmune attack, addiction. A planetary nervous system inherits all of them and scales them. When the substrate that carries every signal becomes unreliable, every downstream organ feels it at once.",
        zh: "每一个神经系统都有自己的失效模式：癫痫、幻觉、瘫痪、自身免疫攻击、成瘾。一个行星级神经系统继承了所有这些模式，并将它们放大。一旦承载所有信号的基质本身变得不可靠，所有下游器官会同步感知到失常。",
      },
      {
        en: "Misinformation is informational seizure. Algorithmic addiction is reward-circuit capture at species scale. Cyberattacks are autoimmune flare-ups. AI manipulation is hallucinated reality fed back into perception. Surveillance is the loss of bodily privacy at the cellular level. Misaligned optimization is a tumor — a subsystem growing on the substrate at the expense of everything else.",
        zh: "虚假信息是信息层的癫痫；算法成瘾是物种尺度上的奖励回路劫持；网络攻击是免疫风暴；AI 操控是把幻觉反馈进感知；监控是细胞层级的身体隐私丧失；目标错位的优化则是肿瘤——一个亚系统以牺牲整体为代价，长在基质上。",
      },
      {
        en: "The new feature is synchronicity. In a planetary nervous system, failure does not propagate from one village to the next. It arrives everywhere at once. The good news and the bad news are the same news: civilization can now do anything in lock-step.",
        zh: "新的特性是「同步性」。在一个行星级神经系统里，失败不再是一个村庄传到下一个村庄。它在所有地方同时到来。好消息和坏消息其实是同一条消息：文明从此可以以同步的步调，做任何事。",
      },
    ],
  },

  {
    num: "09",
    slug: "next",
    accent: "amber",
    eyebrow: { en: "The Next Phase", zh: "下一阶段" },
    headline: {
      en: "Toward planetary intelligence.",
      zh: "迈向行星智能。",
    },
    pull: {
      en: "Human civilization may become a single cognitive system.",
      zh: "人类文明可能最终成为一个统一的认知系统。",
    },
    body: [
      {
        en: "If the trend continues, the next decades are not about more apps. They are about the convergence of senses, memory, attention, cognition, and coordination into a single planetary stack. Imagine a substrate where every sensor, model, agent, ledger, and protocol is reachable from every other. A whole-Earth API. A civilization with introspection.",
        zh: "如果趋势持续下去，未来几十年的关键不再是「更多 App」，而是感官、记忆、注意力、认知、协调——这些功能融汇成一个行星级技术栈：每一个传感器、模型、代理、账本、协议都能从其他任何一处被访问。这是一个「全地球 API」，是一个具备内省能力的文明。",
      },
      {
        en: "The cosmic question is whether such a substrate can be wise as well as competent. A nervous system can be reflexive and stupid, or reflective and brilliant. Civilization at planetary scale gets to decide which. There is no civilizational precedent for this decision — only biological ones, and biology has been working on this problem for half a billion years.",
        zh: "真正的宇宙级问题是：这样一个基质能否在能力之外，同时拥有智慧？神经系统可以是反射性的、愚蠢的，也可以是反思性的、辉煌的。行星级的文明需要选择走哪一边。对此，文明没有先例——只有生物有；而生物处理这件事已经处理了五亿年。",
      },
      {
        en: "The opportunity in front of us is not artificial general intelligence, narrowly defined. It is planetary general intelligence: a coordinated cognitive system that includes humans, machines, AI, and the planet itself. We are not building a tool. We are growing an organ.",
        zh: "摆在面前的机会，不是狭义的「通用人工智能」——而是「行星级的通用智能」：一个把人类、机器、AI 与地球本身都纳入其中的协同认知系统。我们不是在造工具，我们是在让一只器官长出来。",
      },
    ],
    closing: {
      en: "Biological evolution created brains. Civilization created networks. AI may create planetary cognition.",
      zh: "生物进化创造了大脑。文明创造了网络。AI 可能正在创造行星级认知。",
    },
  },
];
