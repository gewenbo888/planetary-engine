import { Bi } from "./lang";

/* ============================================================
   THE TEN SYSTEMS
   ============================================================ */
export type Section = { num: string; id: string; title: Bi; sub: Bi; body: Bi };

export const SECTIONS: Section[] = [
  {
    num: "01", id: "origin",
    title: { en: "The Origin of Planetary Operations", zh: "行星运营的起源" },
    sub: { en: "How coordination scaled from the village to the whole Earth", zh: "协调，如何从村庄扩展到整颗地球" },
    body: {
      en: "Civilization is, at bottom, a coordination problem solved at ever-larger scales. A band of foragers coordinates by conversation; a river civilization coordinates by canal, calendar and granary; an empire coordinates by road, coin and writing; an industrial nation coordinates by rail, telegraph and bureaucracy. Each leap was an infrastructure that let strangers act as if they shared a single nervous system. What we are living through now is the last rung on that ladder: the coordination layer has finally wrapped the entire planet. Eight billion people, every machine and crop and ship, are being woven into one set of interlocking systems. The question is no longer how a society governs itself, but whether a species can operate a world.",
      zh: "文明，归根结底，是一个在越来越大的尺度上被解决的协调问题。一群采集者靠交谈来协调；一个大河文明靠运河、历法与粮仓来协调；一个帝国靠道路、货币与文字来协调；一个工业国家靠铁路、电报与官僚体系来协调。每一次跃升，都是一种基础设施，它让陌生人得以像共享同一套神经系统那样行动。我们如今所经历的，是这道阶梯上的最后一级：协调层，终于包裹住了整颗行星。八十亿人，每一台机器、每一株作物、每一艘船，正被编织进一套相互咬合的系统。问题已不再是一个社会如何治理自己，而是：一个物种，能否运营一个世界。",
    },
  },
  {
    num: "02", id: "energy",
    title: { en: "Energy & Industrial Metabolism", zh: "能量与工业代谢" },
    sub: { en: "The planet runs on a continuous river of power", zh: "行星，靠一条不断流动的能量之河运转" },
    body: {
      en: "Every other planetary system is downstream of energy. Roughly eighteen terawatts of primary power flow through human civilization at every instant — mined, pumped, burned, beamed and wired into the machines that grow our food, move our goods, cool our data and warm our homes. This is the planet's metabolism: a global circulatory system that turns buried sunlight and split atoms into the work of a civilization, and exhausts the difference as waste heat and carbon. Like any metabolism it is unforgiving. Let the river falter — a blackout, a fuel shock, a grid out of balance for a few seconds — and the systems it feeds seize within hours. The defining operational fact of the 21st century is that this river is being rebuilt mid-flow: from combustion to electrons, from point sources to a software-balanced planetary grid.",
      zh: "其他每一个行星系统，都位于能量的下游。大约十八太瓦的一次能源，在每一个瞬间穿流过人类文明——被开采、抽取、燃烧、传输、布线，进入那些种植粮食、搬运货物、冷却数据、温暖居所的机器。这就是行星的代谢：一套全球性的循环系统，它把被埋藏的阳光与被劈开的原子，转化为一个文明的功，再把其中的差额作为废热与碳排出。如同任何代谢，它毫不留情。让这条河稍一迟疑——一次停电、一场燃料冲击、电网失衡仅仅几秒——它所喂养的系统便会在数小时内瘫痪。二十一世纪在运营上最具定义性的事实是：这条河，正在边流动边被重建——从燃烧转向电子，从点源转向一张由软件平衡的行星电网。",
    },
  },
  {
    num: "03", id: "food",
    title: { en: "Food, Water & Life-Support", zh: "粮食、水与生命支持" },
    sub: { en: "Earth is a closed habitat we are learning to manage", zh: "地球，是一个我们正学着管理的封闭栖息舱" },
    body: {
      en: "Strip away the romance and a planet is a life-support system with a fixed inventory: so much arable soil, so much fresh water, so many fish, so much nitrogen we can pull from the air. Civilization is the machine that converts that inventory into the four thousand calories a day each of us, fed and clothed and moved, effectively consumes. The Haber-Bosch process alone — synthesising fertiliser from air and gas — feeds roughly half of humanity; remove it and billions starve. Irrigation, refrigeration, global shipping and seed science have turned a patchwork of local famines into a single tightly-coupled food system, immensely productive and immensely fragile. The same logic that runs a spacecraft's life support now runs the planet: monitor the inputs, recycle the outputs, and never let any single loop — water, soil, protein, pollination — quietly run dry.",
      zh: "剥去浪漫，一颗行星不过是一套库存固定的生命支持系统：就这么多可耕之土、这么多淡水、这么多鱼、这么多能从空气中固定的氮。文明，就是那台机器——它把这份库存，转化为我们每个人在吃饱、穿暖、被运送之后，实际消耗的每天约四千卡路里。单是哈伯—博施法——从空气与天然气中合成化肥——就喂养着大约一半的人类；移除它，数十亿人将挨饿。灌溉、冷藏、全球海运与种子科学，已把一块块局部的饥荒，拼合成一套紧密耦合的单一粮食系统——产出惊人，也脆弱惊人。那套运行着航天器生命支持的逻辑，如今正运行着整颗行星：监测输入、回收输出，绝不让任何单一回路——水、土、蛋白、授粉——悄然枯竭。",
    },
  },
  {
    num: "04", id: "logistics",
    title: { en: "Transport, Shipping & Global Logistics", zh: "运输、航运与全球物流" },
    sub: { en: "The circulatory system that moves the physical world", zh: "搬运物质世界的循环系统" },
    body: {
      en: "At any moment, tens of thousands of container ships, freight trains, trucks and aircraft are in motion, threading a single object — a phone, a vaccine, a tonne of wheat — through a relay of ports, hubs and warehouses tuned to the hour. Ninety percent of world trade moves by sea, funnelled through a handful of choke points so narrow that a single grounded ship in the Suez Canal can cost the world economy billions a day. This is planetary circulation: not a metaphor but literal logistics, the just-in-time bloodstream that lets a city of twenty million eat without keeping more than a few days of food inside its limits. Its great virtue, efficiency, is also its great exposure. A pandemic, a war, a closed strait, and the shelves empty — revealing how much of modern life depends on a choreography most people never see.",
      zh: "在任何一个瞬间，数以万计的集装箱船、货运列车、卡车与飞机正在移动，把单一一件物品——一部手机、一支疫苗、一吨小麦——穿过一连串按小时调校的港口、枢纽与仓库。世界贸易的九成经由海洋运送，被汇聚进区区几个咽喉要道，狭窄到苏伊士运河里一艘搁浅的船，就能让世界经济每天损失数十亿。这就是行星循环：不是比喻，而是字面意义上的物流——那条准时制的血流，它让一座两千万人口的城市得以进食，而境内储备的食物从不超过几天。它最大的美德，效率，也正是它最大的暴露面。一场疫情、一场战争、一道被封锁的海峡，货架便会空荡——揭示出现代生活有多大一部分，依赖着一支绝大多数人从未见过的编舞。",
    },
  },
  {
    num: "05", id: "information",
    title: { en: "Information, Internet & Planetary Computation", zh: "信息、互联网与行星计算" },
    sub: { en: "Earth has grown a digital nervous system", zh: "地球，已长出一套数字神经系统" },
    body: {
      en: "Beneath the oceans run more than a million kilometres of fibre-optic cable; above them, thousands of satellites; between them, a planetary mesh of data centres that now consume a measurable slice of global electricity. Together they form something genuinely new: a nervous system for the species, carrying sensation, memory and increasingly cognition at the speed of light. Markets clear, grids balance, planes route, diseases get tracked and a billion conversations happen across this single fabric. The deep question is whether Earth is becoming, in some real sense, a planetary-scale information processor — sensing its own state, modelling its own future, and acting on itself. We are not there. But every new sensor, model and feedback loop pulls the planet a little further from a collection of disconnected places and a little closer to a single, observable, computable system.",
      zh: "海洋之下，铺设着超过一百万公里的光缆；海洋之上，数千颗卫星；二者之间，一张行星级的数据中心网格——它如今消耗着全球电力中一个可被测量的切片。它们共同构成了某种真正崭新的东西：一套属于这个物种的神经系统，以光速承载着感觉、记忆，以及越来越多的认知。市场出清、电网平衡、飞机选路、疾病被追踪、十亿场对话，都在这同一张织物上发生。最深的问题是：地球，是否正在某种真实的意义上，成为一台行星尺度的信息处理器——感知自身的状态、为自身的未来建模、并对自身采取行动。我们尚未抵达那里。但每一个新的传感器、模型与反馈回路，都把这颗行星，从一堆互不相连的地点，向一个单一、可观测、可计算的系统，又拉近了一点。",
    },
  },
  {
    num: "06", id: "governance",
    title: { en: "Governance, Law & Coordination", zh: "治理、法律与协调" },
    sub: { en: "The hardest problems are the ones no one can solve alone", zh: "最难的问题，是没有人能独自解决的那些" },
    body: {
      en: "Infrastructure moves matter and energy; governance decides what gets moved, for whom, and at whose cost. For most of history this happened inside the hard shell of a state — laws, taxes, courts, a monopoly on force over a patch of ground. But the defining problems of a planetary civilization spill across every border by their nature: a warming atmosphere, a novel virus, a fishery, a financial contagion, a frontier AI system. None can be solved by any single government, and there is no government of the whole. So coordination has to be improvised out of treaties, standards, markets and norms — a patchwork that is real but slow, voluntary and fragile. The central operational tension of the century is this mismatch: planetary problems arriving on the timescale of years, governed by institutions built to defend the interests of nations on the timescale of decades.",
      zh: "基础设施搬运物质与能量；治理则决定什么被搬运、为了谁、由谁付出代价。在历史的大部分时间里，这发生在国家坚硬的外壳之内——法律、税收、法庭，以及对一片土地之上暴力的垄断。但一个行星文明最具定义性的问题，就其本性而言，会溢出每一条边界：一个变暖的大气层、一种新型病毒、一片渔场、一场金融传染、一个前沿 AI 系统。它们中没有一个能由任何单一政府解决，而又不存在一个统辖整体的政府。于是，协调只能从条约、标准、市场与规范中临时拼凑出来——一床真实却缓慢、自愿而脆弱的百衲被。本世纪在运营上最核心的张力正在于此种错配：行星级问题以「年」为时间尺度到来，而治理它们的机构，却是为在「十年」尺度上捍卫各国利益而建。",
    },
  },
  {
    num: "07", id: "climate",
    title: { en: "Climate, Biosphere & Ecological Management", zh: "气候、生物圈与生态管理" },
    sub: { en: "We are becoming the planet's regulatory system, ready or not", zh: "无论是否准备好，我们正成为行星的调节系统" },
    body: {
      en: "For four billion years the biosphere regulated itself — carbon, nitrogen, temperature and water cycling through feedbacks no one designed. In the span of two centuries one species has become a geological force, large enough to shift the composition of the atmosphere and the acidity of the oceans. The unsettling implication is that having destabilised these cycles, we now have no choice but to help steer them. Scientists map nine planetary boundaries — climate, biodiversity, nutrient flows, freshwater, land, and others — that bound a safe operating space for humanity, and we have already pushed several into the red. To stay inside them means actively managing forests, fisheries, soils and the carbon cycle at global scale: monitoring, restoring, and in places engineering the very systems that once ran on their own. Humanity is, in effect, being conscripted as the operator of Earth's life-support — a job we never trained for and cannot resign from.",
      zh: "在四十亿年里，生物圈一直自我调节——碳、氮、温度与水，在无人设计的反馈中循环。而在区区两个世纪里，一个物种已成为一股地质之力，足以改变大气的成分与海洋的酸度。令人不安的推论是：既已动摇了这些循环，我们如今别无选择，只能帮着掌舵。科学家划出九条行星边界——气候、生物多样性、养分流、淡水、土地，及其他——它们框定了人类的安全运营空间，而我们已把其中数条推入红区。要留在边界之内，意味着在全球尺度上主动管理森林、渔场、土壤与碳循环：监测、修复，并在某些地方，亲手工程化那些曾经自行运转的系统。人类，实际上正被征召为地球生命支持系统的运营者——一份我们从未受训、也无法辞去的工作。",
    },
  },
  {
    num: "08", id: "ai",
    title: { en: "AI, Automation & Autonomous Systems", zh: "AI、自动化与自主系统" },
    sub: { en: "An operating layer is being slid under civilization", zh: "一层操作系统，正被悄然垫入文明之下" },
    body: {
      en: "Coordination at planetary scale outruns human attention. No control room of people can balance a continental grid millisecond by millisecond, route a million packages, hedge a global portfolio, or hold a model of an entire supply chain in mind. So we are quietly delegating these jobs to software — and increasingly to learning systems that perceive, predict and act faster than we can supervise. The frontier is the digital twin: a live, data-fed simulation of a city, a grid, a port, eventually the planet, against which decisions are tested before they touch the real thing. Push this far enough and AI stops being a tool inside the system and becomes the operating layer of the system — the thing that actually runs the loops. That promises stability beyond human reach and poses the deepest governance question of all: how to stay meaningfully in command of a planet increasingly steered at machine speed.",
      zh: "行星尺度的协调，已跑赢了人类的注意力。没有任何一间由人组成的控制室，能逐毫秒地平衡一张洲际电网、为百万件包裹选路、对冲一个全球投资组合，或在脑中持有一整条供应链的模型。于是我们正悄悄把这些活儿，委托给软件——并越来越多地委托给那些感知、预测与行动都快过我们监督能力的学习系统。前沿，是数字孪生：一座城市、一张电网、一个港口，乃至最终一整颗行星的、由数据实时喂养的仿真——在决策触及真实之物以前，先在其上接受检验。把这条路走得足够远，AI 便不再是系统内的一件工具，而成为系统的操作层——那个真正运行着各个回路的东西。它许诺一种超出人类所及的稳定，也抛出了一切问题中最深的那个治理之问：当一颗行星越来越多地以机器速度被掌舵，我们如何保持有意义的指挥权。",
    },
  },
  {
    num: "09", id: "space",
    title: { en: "Space Expansion & Multi-Planetary Civilization", zh: "太空扩张与多行星文明" },
    sub: { en: "Operations are beginning to extend past the atmosphere", zh: "运营，开始向大气层之外延伸" },
    body: {
      en: "Planetary operations are already partly extraterrestrial. The satellites that time our markets, navigate our ships, watch our weather and carry our signals are infrastructure that happens to be in orbit — and low Earth orbit is becoming as congested and contested as any sea lane. The next rungs are visible: constellations of thousands of satellites, reusable rockets collapsing the cost of reaching space, plans for lunar bases, orbital manufacturing, asteroid resources and, on the horizon, a self-sustaining settlement on Mars. Each step stretches the coordination problem across a larger volume and a longer light-delay. To run a base on the Moon or a city on Mars is to run a life-support system with no biosphere to fall back on — planetary operations in their purest, most demanding form. The skill we are forced to learn at home is exactly the skill the rest of the solar system will require.",
      zh: "行星运营，早已有一部分发生在地球之外。那些为我们的市场授时、为船舶导航、观测天气、承载信号的卫星，是恰好身处轨道的基础设施——而近地轨道，正变得像任何一条海上航道一样拥挤而充满争夺。下一级级阶已然可见：由数千颗卫星组成的星座、把抵达太空之成本压垮的可复用火箭、月球基地的计划、在轨制造、小行星资源，以及在地平线上，一座能够自给自足的火星定居点。每一步，都把协调问题拉伸到更大的体积与更长的光延迟之上。运营一座月球基地或一座火星城市，就是运营一套没有生物圈可作退路的生命支持系统——这是行星运营最纯粹、也最严苛的形式。我们被迫在家园学会的本领，恰恰正是太阳系其余之处所将要求的本领。",
    },
  },
  {
    num: "10", id: "synthesis",
    title: { en: "The Unified Planetary Operations Model", zh: "统一行星运营模型" },
    sub: { en: "One civilization, learning to run one world", zh: "一个文明，学着运营一个世界" },
    body: {
      en: "Seen whole, the systems stop looking separate. Energy powers logistics; logistics distributes food; information coordinates both; governance allocates them; the biosphere bounds them all; AI is beginning to run the loops; and space is where they spill over the edge. They are facets of one thing: a civilization-scale intelligence, made of people and machines and institutions, learning to keep a planet's life-support, infrastructure and information in working order. This is the unified model — not a master controller, but an emergent property of billions of coupled decisions, increasingly mediated by shared systems. The deepest claim of this atlas is that 'progress' and 'sustainability' are the same measurement seen twice: both ask whether our coordination capacity is growing fast enough to keep pace with the complexity we ourselves keep creating. Operating a planet is not a metaphor. It is the actual, unfinished project of the century.",
      zh: "整体地看，这些系统便不再显得彼此分离。能量驱动物流；物流分配粮食；信息协调二者；治理对它们进行配置；生物圈框定它们的全部；AI 开始运行那些回路；而太空，是它们溢出边缘之处。它们是同一样东西的诸多侧面：一种文明尺度的智能——由人、机器与制度构成——正学着让一颗行星的生命支持、基础设施与信息，维持在可运转的状态。这就是统一模型——不是一个总控制器，而是数十亿个相互耦合的决策所涌现出的属性，并越来越多地由共享系统所中介。这部图集最深的主张是：「进步」与「可持续」，是同一项测量被看了两遍：二者都在追问——我们的协调能力，是否增长得足够快，以跟上我们自己不断创造的复杂度。运营一颗行星，并非比喻。它是本世纪那项真实而尚未完成的工程。",
    },
  },
];

/* ============================================================
   §1 — COORDINATION-SCALE LADDER (CoordinationLadder)
   "people" = log10 of humans held in one coordinated system
   ============================================================ */
export type CoordScale = { key: string; era: Bi; name: Bi; people: number; logLabel: Bi; mechanism: Bi; accent: string };
export const COORD_SCALES: CoordScale[] = [
  { key: "band", era: { en: "~2 Myr ago", zh: "约200万年前" }, name: { en: "Forager band", zh: "采集部落" }, people: 1.5, logLabel: { en: "~30 people", zh: "约30人" }, mechanism: { en: "Coordination by speech, kinship and shared memory — everyone known to everyone.", zh: "靠言语、亲缘与共享记忆来协调——人人彼此相识。" }, accent: "#8a9bb4" },
  { key: "village", era: { en: "~10,000 BCE", zh: "约公元前1万年" }, name: { en: "Village & farm", zh: "村庄与农田" }, people: 2.7, logLabel: { en: "~500 people", zh: "约500人" }, mechanism: { en: "Settled agriculture binds people to land, season and surplus — the first stored future.", zh: "定居农业把人绑定于土地、季节与盈余——第一个被储存的未来。" }, accent: "#6ee7b7" },
  { key: "river", era: { en: "~3000 BCE", zh: "约公元前3000年" }, name: { en: "River civilization", zh: "大河文明" }, people: 5, logLabel: { en: "~100k people", zh: "约10万人" }, mechanism: { en: "Irrigation, calendar, granary and writing — the first true operations of a society.", zh: "灌溉、历法、粮仓与文字——一个社会最早的真正运营。" }, accent: "#34d399" },
  { key: "empire", era: { en: "~500 BCE", zh: "约公元前500年" }, name: { en: "Empire", zh: "帝国" }, people: 7, logLabel: { en: "~10M people", zh: "约1000万人" }, mechanism: { en: "Roads, coinage, law and standing armies extend one command over vast distance.", zh: "道路、货币、法律与常备军，把一道号令延伸至辽阔的距离。" }, accent: "#fbbf24" },
  { key: "nation", era: { en: "1600s–1800s", zh: "17–19世纪" }, name: { en: "Nation-state", zh: "民族国家" }, people: 7.7, logLabel: { en: "~50M people", zh: "约5000万人" }, mechanism: { en: "Maps, census, bureaucracy and the printing press make a population legible and taxable.", zh: "地图、人口普查、官僚体系与印刷术，让一国人口变得可读、可征税。" }, accent: "#f59e0b" },
  { key: "industrial", era: { en: "1800s–1900s", zh: "19–20世纪" }, name: { en: "Industrial nation", zh: "工业国家" }, people: 9, logLabel: { en: "~1B people", zh: "约10亿人" }, mechanism: { en: "Rail, telegraph, electric grid and the clock synchronise millions to the minute.", zh: "铁路、电报、电网与时钟，把数百万人同步到「分钟」。" }, accent: "#22d3ee" },
  { key: "global", era: { en: "1950s →", zh: "1950年代 →" }, name: { en: "Global networks", zh: "全球网络" }, people: 9.7, logLabel: { en: "~5B+ people", zh: "约50亿+人" }, mechanism: { en: "Containers, jets, the internet and global finance couple the planet into one market and one feed.", zh: "集装箱、喷气机、互联网与全球金融，把行星耦合进同一个市场、同一道信息流。" }, accent: "#60a5fa" },
  { key: "planet", era: { en: "Now →", zh: "当下 →" }, name: { en: "Planetary system", zh: "行星系统" }, people: 9.9, logLabel: { en: "~8B people + machines", zh: "约80亿人 + 机器" }, mechanism: { en: "Sensors, models and autonomous loops begin to run the whole as one observable system.", zh: "传感器、模型与自主回路，开始把整体作为一个可观测的系统来运行。" }, accent: "#3b82f6" },
];

/* ============================================================
   §2 — PLANETARY METABOLISM (PlanetaryMetabolism)
   global primary energy ~18 TW. shares approximate, illustrative.
   ============================================================ */
export type FlowNode = { key: string; name: Bi; share: number; accent: string };
export const ENERGY_SOURCES: FlowNode[] = [
  { key: "oil", name: { en: "Oil", zh: "石油" }, share: 31, accent: "#f59e0b" },
  { key: "coal", name: { en: "Coal", zh: "煤" }, share: 27, accent: "#d97706" },
  { key: "gas", name: { en: "Natural gas", zh: "天然气" }, share: 23, accent: "#fbbf24" },
  { key: "renew", name: { en: "Hydro & renewables", zh: "水电与可再生" }, share: 13, accent: "#34d399" },
  { key: "nuclear", name: { en: "Nuclear", zh: "核能" }, share: 4, accent: "#22d3ee" },
  { key: "bio", name: { en: "Traditional biomass", zh: "传统生物质" }, share: 2, accent: "#6ee7b7" },
];
export const ENERGY_SECTORS: FlowNode[] = [
  { key: "industry", name: { en: "Industry", zh: "工业" }, share: 30, accent: "#60a5fa" },
  { key: "transport", name: { en: "Transport", zh: "运输" }, share: 27, accent: "#3b82f6" },
  { key: "buildings", name: { en: "Buildings", zh: "建筑" }, share: 22, accent: "#22d3ee" },
  { key: "waste", name: { en: "Conversion & waste heat", zh: "转换与废热" }, share: 21, accent: "#586781" },
];
export type Stat = { value: Bi; label: Bi; gloss: Bi; accent: string };
export const ENERGY_STATS: Stat[] = [
  { value: { en: "~18 TW", zh: "约18太瓦" }, label: { en: "Civilization's power draw", zh: "文明的功率" }, gloss: { en: "Continuous primary energy flowing through human systems, every second.", zh: "每一秒穿流过人类系统的一次能源。" }, accent: "#fbbf24" },
  { value: { en: "~80%", zh: "约80%" }, label: { en: "Still fossil", zh: "仍为化石" }, gloss: { en: "Share of primary energy from oil, coal and gas — the river mid-rebuild.", zh: "来自油、煤、气的一次能源占比——正被边流边改的河。" }, accent: "#d97706" },
  { value: { en: "< 1 sec", zh: "< 1秒" }, label: { en: "Grid balance window", zh: "电网平衡窗口" }, gloss: { en: "Supply must match demand continuously, or frequency drifts and the grid trips.", zh: "供需须持续匹配，否则频率漂移、电网跳闸。" }, accent: "#22d3ee" },
  { value: { en: "~4×", zh: "约4倍" }, label: { en: "Electricity by 2050?", zh: "2050年用电?" }, gloss: { en: "Electrifying transport, heat and industry could multiply demand on the grid.", zh: "运输、供热与工业的电气化，或令电网需求倍增。" }, accent: "#60a5fa" },
];

/* ============================================================
   §3 — LIFE-SUPPORT (LifeSupportSim)
   ============================================================ */
export const LIFE_SUPPORT_STATS: Stat[] = [
  { value: { en: "~50%", zh: "约50%" }, label: { en: "Fed by synthetic nitrogen", zh: "靠合成氮喂养" }, gloss: { en: "Share of humanity dependent on Haber-Bosch fertiliser pulled from the air.", zh: "依赖哈伯—博施法从空气固氮之化肥的人类比例。" }, accent: "#34d399" },
  { value: { en: "~70%", zh: "约70%" }, label: { en: "Of fresh water to farms", zh: "淡水用于农业" }, gloss: { en: "Most of the planet's accessible fresh water is spent growing food.", zh: "行星可取用淡水的大半，都花在了种植粮食上。" }, accent: "#22d3ee" },
  { value: { en: "~3 days", zh: "约3天" }, label: { en: "Food inside a megacity", zh: "巨型城市内的存粮" }, gloss: { en: "Just-in-time supply means cities hold only days of food at any time.", zh: "准时制供应，意味着城市任何时候只存有数日的粮食。" }, accent: "#fbbf24" },
  { value: { en: "~1/3", zh: "约1/3" }, label: { en: "Of food wasted", zh: "粮食被浪费" }, gloss: { en: "Roughly a third of all food produced is lost or wasted before it is eaten.", zh: "所生产的全部粮食，约有三分之一在被吃掉之前损失或浪费。" }, accent: "#60a5fa" },
];
export type LifeInput = { key: string; name: Bi; gloss: Bi; min: number; max: number; def: number; unit: Bi };
export const LIFE_INPUTS: LifeInput[] = [
  { key: "yield", name: { en: "Crop yield", zh: "作物产量" }, gloss: { en: "Tonnes per hectare — set by seeds, fertiliser and climate.", zh: "每公顷吨数——由种子、化肥与气候决定。" }, min: 40, max: 160, def: 100, unit: { en: "% of today", zh: "占今日%" } },
  { key: "diet", name: { en: "Diet (meat share)", zh: "膳食（肉类占比）" }, gloss: { en: "Higher meat means more land and grain spent per calorie eaten.", zh: "肉类越多，每卡路里所耗土地与粮食越多。" }, min: 0, max: 100, def: 40, unit: { en: "% animal cal", zh: "动物卡%" } },
  { key: "water", name: { en: "Water availability", zh: "水可用量" }, gloss: { en: "Irrigation, desalination and rainfall together.", zh: "灌溉、海水淡化与降雨之和。" }, min: 40, max: 160, def: 100, unit: { en: "% of today", zh: "占今日%" } },
  { key: "waste", name: { en: "Waste reduction", zh: "减少浪费" }, gloss: { en: "Cutting the third of food lost between farm and fork.", zh: "削减从农田到餐叉间损失的那三分之一。" }, min: 0, max: 100, def: 20, unit: { en: "% recovered", zh: "回收%" } },
];

/* ============================================================
   §4 — GLOBAL LOGISTICS (LogisticsNetwork)
   ports on an equirectangular map (x,y normalized 0..1)
   ============================================================ */
export type Port = { name: Bi; x: number; y: number; size: number; accent: string };
export const PORTS: Port[] = [
  { name: { en: "Shanghai", zh: "上海" }, x: 0.815, y: 0.40, size: 1.0, accent: "#fbbf24" },
  { name: { en: "Singapore", zh: "新加坡" }, x: 0.755, y: 0.55, size: 0.95, accent: "#22d3ee" },
  { name: { en: "Rotterdam", zh: "鹿特丹" }, x: 0.505, y: 0.27, size: 0.8, accent: "#60a5fa" },
  { name: { en: "Los Angeles", zh: "洛杉矶" }, x: 0.155, y: 0.37, size: 0.78, accent: "#34d399" },
  { name: { en: "Dubai", zh: "迪拜" }, x: 0.625, y: 0.42, size: 0.72, accent: "#f59e0b" },
  { name: { en: "New York", zh: "纽约" }, x: 0.275, y: 0.34, size: 0.7, accent: "#93c5fd" },
  { name: { en: "Hong Kong", zh: "香港" }, x: 0.80, y: 0.46, size: 0.82, accent: "#67e8f9" },
  { name: { en: "Santos", zh: "桑托斯" }, x: 0.335, y: 0.70, size: 0.6, accent: "#6ee7b7" },
  { name: { en: "Durban", zh: "德班" }, x: 0.565, y: 0.74, size: 0.55, accent: "#fcd34d" },
  { name: { en: "Sydney", zh: "悉尼" }, x: 0.905, y: 0.78, size: 0.55, accent: "#3b82f6" },
];
export const LANES: [number, number][] = [
  [0, 1], [1, 2], [1, 4], [4, 2], [0, 6], [6, 1], [3, 0], [3, 5], [5, 2], [1, 9], [7, 3], [8, 1], [8, 2], [0, 3], [6, 3],
];
export const LOGISTICS_STATS: Stat[] = [
  { value: { en: "~90%", zh: "约90%" }, label: { en: "Of trade by sea", zh: "贸易经由海运" }, gloss: { en: "The ocean is the backbone; everything else is the last mile.", zh: "海洋是骨干；其余一切，都是最后一公里。" }, accent: "#22d3ee" },
  { value: { en: "~6,000", zh: "约6000" }, label: { en: "Container ships at sea", zh: "海上的集装箱船" }, gloss: { en: "A standing fleet moving the physical economy across the water.", zh: "一支常驻船队，在水上搬运着实体经济。" }, accent: "#60a5fa" },
  { value: { en: "~12%", zh: "约12%" }, label: { en: "Of trade via Suez", zh: "贸易经苏伊士" }, gloss: { en: "Choke points concentrate risk: one blocked canal stalls the world.", zh: "咽喉要道把风险集中：一道被堵的运河，便令世界停摆。" }, accent: "#f59e0b" },
  { value: { en: "~$1/unit", zh: "约$1/件" }, label: { en: "Cost to ship a TV", zh: "海运一台电视" }, gloss: { en: "Scale made global freight almost free per item — and the system invisible.", zh: "规模让全球货运每件几近免费——也让系统隐于无形。" }, accent: "#34d399" },
];

/* ============================================================
   §5 — DIGITAL NERVOUS SYSTEM (DigitalNervousSystem)
   ============================================================ */
export type InfoLayer = { key: string; name: Bi; gloss: Bi; accent: string };
export const INFO_LAYERS: InfoLayer[] = [
  { key: "sense", name: { en: "Sensing", zh: "感知" }, gloss: { en: "Billions of sensors, phones and satellites — the planet's sense organs.", zh: "数十亿传感器、手机与卫星——行星的感觉器官。" }, accent: "#34d399" },
  { key: "cable", name: { en: "Fibre & cable", zh: "光纤与电缆" }, gloss: { en: "1M+ km of submarine cable carries ~99% of intercontinental data.", zh: "百万公里以上海缆，承载约99%的洲际数据。" }, accent: "#22d3ee" },
  { key: "orbit", name: { en: "Satellites", zh: "卫星" }, gloss: { en: "Thousands of relays for timing, navigation, weather and signal.", zh: "数千颗中继——授时、导航、气象与信号。" }, accent: "#60a5fa" },
  { key: "compute", name: { en: "Data centres", zh: "数据中心" }, gloss: { en: "A planetary mesh of memory and compute — the cortex.", zh: "一张行星级的记忆与算力网格——皮层。" }, accent: "#3b82f6" },
  { key: "model", name: { en: "Models & AI", zh: "模型与 AI" }, gloss: { en: "Systems that predict and increasingly decide — emerging cognition.", zh: "进行预测、并越来越多地决策的系统——正涌现的认知。" }, accent: "#fbbf24" },
];
export const INFO_STATS: Stat[] = [
  { value: { en: "1M+ km", zh: "百万+公里" }, label: { en: "Submarine cable", zh: "海底光缆" }, gloss: { en: "The physical internet runs along the ocean floor.", zh: "物理意义上的互联网，沿着洋底铺设。" }, accent: "#22d3ee" },
  { value: { en: "~10,000", zh: "约1万" }, label: { en: "Active satellites", zh: "在役卫星" }, gloss: { en: "And rising fast as constellations fill low Earth orbit.", zh: "随星座填满近地轨道而快速攀升。" }, accent: "#60a5fa" },
  { value: { en: "~1.5%", zh: "约1.5%" }, label: { en: "Of electricity to data", zh: "电力用于数据" }, gloss: { en: "Data centres' share of global power — and climbing with AI.", zh: "数据中心占全球电力的份额——并随 AI 攀升。" }, accent: "#3b82f6" },
  { value: { en: "~150 ZB", zh: "约150泽字节" }, label: { en: "Data created / year", zh: "每年产生数据" }, gloss: { en: "The species' memory now grows faster than anyone can read it.", zh: "这个物种的记忆，如今增长得比任何人能读取的更快。" }, accent: "#fbbf24" },
];

/* ============================================================
   §6 — GOVERNANCE / COORDINATION (CoordinationGame)
   ============================================================ */
export type Challenge = { key: string; name: Bi; gloss: Bi; difficulty: number; accent: string };
export const COORD_CHALLENGES: Challenge[] = [
  { key: "climate", name: { en: "Climate change", zh: "气候变化" }, gloss: { en: "Costs are shared and delayed; benefits of defecting are private and immediate.", zh: "代价是共担且延迟的；背叛的好处，则是私有且即时的。" }, difficulty: 0.92, accent: "#f59e0b" },
  { key: "pandemic", name: { en: "Pandemics", zh: "流行病" }, gloss: { en: "A virus ignores borders; surveillance, vaccines and data must cross them too.", zh: "病毒无视边界；监测、疫苗与数据，也必须越过边界。" }, difficulty: 0.7, accent: "#34d399" },
  { key: "ai", name: { en: "AI regulation", zh: "AI 监管" }, gloss: { en: "A fast-moving general technology with no precedent and racing incentives.", zh: "一项快速演进、毫无先例、且充满竞速激励的通用技术。" }, difficulty: 0.85, accent: "#fbbf24" },
  { key: "trade", name: { en: "Trade & finance", zh: "贸易与金融" }, gloss: { en: "Dense gains from cooperation, but contagion travels the same channels.", zh: "合作带来稠密的收益，但传染也走同样的渠道。" }, difficulty: 0.55, accent: "#60a5fa" },
  { key: "fishery", name: { en: "Oceans & fisheries", zh: "海洋与渔业" }, gloss: { en: "A classic commons: shared stock, individual nets, slow feedback.", zh: "一个典型的公地：共享的存量、各自的渔网、缓慢的反馈。" }, difficulty: 0.78, accent: "#22d3ee" },
  { key: "nuclear", name: { en: "Nuclear & arms", zh: "核与军备" }, gloss: { en: "Catastrophic tail risk forces cooperation even among rivals.", zh: "灾难性的尾部风险，迫使即便是对手也得合作。" }, difficulty: 0.6, accent: "#93c5fd" },
];
export type GovTool = { name: Bi; gloss: Bi };
export const GOV_TOOLS: GovTool[] = [
  { name: { en: "Treaties", zh: "条约" }, gloss: { en: "Binding promises between states — strong on paper, weak on enforcement.", zh: "国家间有约束力的承诺——纸上有力，执行无力。" } },
  { name: { en: "Standards", zh: "标准" }, gloss: { en: "Shared technical rules that let systems interoperate without a ruler.", zh: "共享的技术规则，让系统无需统治者即可互操作。" } },
  { name: { en: "Markets & prices", zh: "市场与价格" }, gloss: { en: "Carbon prices and tariffs steer behaviour through incentive, not command.", zh: "碳价与关税，靠激励而非命令来引导行为。" } },
  { name: { en: "Norms", zh: "规范" }, gloss: { en: "Unwritten expectations — the cheapest and most fragile coordination of all.", zh: "不成文的期待——一切协调中最廉价、也最脆弱的一种。" } },
];

/* ============================================================
   §7 — PLANETARY BOUNDARIES (PlanetaryBoundaries)
   pressure 0..100 (100 = far into danger)
   ============================================================ */
export type Boundary = { key: string; name: Bi; pressure: number; status: "safe" | "rising" | "danger"; gloss: Bi };
export const BOUNDARIES: Boundary[] = [
  { key: "climate", name: { en: "Climate change", zh: "气候变化" }, pressure: 78, status: "danger", gloss: { en: "CO₂ past 420 ppm; the master dial that moves all the others.", zh: "CO₂ 已超 420 ppm；那个牵动其余一切的主旋钮。" } },
  { key: "biosphere", name: { en: "Biosphere integrity", zh: "生物圈完整性" }, pressure: 88, status: "danger", gloss: { en: "Extinction rates far above background — the web of life thinning.", zh: "灭绝速率远超本底——生命之网正在变薄。" } },
  { key: "nutrient", name: { en: "Nitrogen & phosphorus", zh: "氮与磷" }, pressure: 90, status: "danger", gloss: { en: "Fertiliser runoff has overwhelmed the planet's nutrient cycles.", zh: "化肥径流，已压垮行星的养分循环。" } },
  { key: "novel", name: { en: "Novel entities", zh: "新型物质" }, pressure: 82, status: "danger", gloss: { en: "Plastics, chemicals and synthetics the biosphere never evolved with.", zh: "塑料、化学品与合成物——生物圈从未与之共同演化。" } },
  { key: "landuse", name: { en: "Land-system change", zh: "土地系统变化" }, pressure: 62, status: "rising", gloss: { en: "Forests cleared for farmland erode the planet's regulation.", zh: "为农田而清除的森林，侵蚀着行星的调节力。" } },
  { key: "freshwater", name: { en: "Freshwater use", zh: "淡水使用" }, pressure: 58, status: "rising", gloss: { en: "Rivers and aquifers drawn down faster than they refill.", zh: "河流与含水层，被抽取得快过其回补。" } },
  { key: "ocean", name: { en: "Ocean acidification", zh: "海洋酸化" }, pressure: 52, status: "rising", gloss: { en: "The sea absorbs our carbon and turns slowly, dangerously sour.", zh: "海洋吸收我们的碳，并缓慢而危险地变酸。" } },
  { key: "aerosol", name: { en: "Aerosol loading", zh: "气溶胶负载" }, pressure: 45, status: "rising", gloss: { en: "Particulate haze that dims skies and shifts the monsoon.", zh: "使天空变暗、令季风偏移的颗粒物霾。" } },
  { key: "ozone", name: { en: "Stratospheric ozone", zh: "平流层臭氧" }, pressure: 22, status: "safe", gloss: { en: "Healing — proof that a planetary boundary can be steered back.", zh: "正在愈合——证明一条行星边界可以被掌舵拉回。" } },
];

/* ============================================================
   §8 — AUTONOMY STACK (AutonomyStack)
   ============================================================ */
export type StackLayer = { key: string; name: Bi; gloss: Bi; accent: string };
export const CONTROL_STACK: StackLayer[] = [
  { key: "sense", name: { en: "Sense", zh: "感知" }, gloss: { en: "Sensors, satellites and meters read the live state of the world.", zh: "传感器、卫星与仪表，读取世界的实时状态。" }, accent: "#34d399" },
  { key: "data", name: { en: "Data fabric", zh: "数据织物" }, gloss: { en: "Streams fused into one queryable picture of the system.", zh: "数据流被融合为一幅可查询的系统全景。" }, accent: "#22d3ee" },
  { key: "twin", name: { en: "Digital twin", zh: "数字孪生" }, gloss: { en: "A live simulation that mirrors and forecasts the real system.", zh: "一个镜像并预测真实系统的实时仿真。" }, accent: "#60a5fa" },
  { key: "decide", name: { en: "Decide", zh: "决策" }, gloss: { en: "Models choose actions against goals and constraints.", zh: "模型依目标与约束，选择行动。" }, accent: "#3b82f6" },
  { key: "act", name: { en: "Actuate", zh: "执行" }, gloss: { en: "Commands flow back to grids, fleets, valves and prices.", zh: "指令回流至电网、车队、阀门与价格。" }, accent: "#fbbf24" },
  { key: "feedback", name: { en: "Feedback", zh: "反馈" }, gloss: { en: "Outcomes are re-sensed and the loop closes — and learns.", zh: "结果被重新感知，回路闭合——并学习。" }, accent: "#f59e0b" },
];
export type AutonomyLevel = { lvl: string; name: Bi; gloss: Bi };
export const AUTONOMY_LEVELS: AutonomyLevel[] = [
  { lvl: "L0", name: { en: "Manual", zh: "手动" }, gloss: { en: "Humans read instruments and act. Operators in a room.", zh: "人读取仪表并行动。控制室里的操作员。" } },
  { lvl: "L1", name: { en: "Assisted", zh: "辅助" }, gloss: { en: "Software advises; people still decide and execute.", zh: "软件建议；人仍然决策与执行。" } },
  { lvl: "L2", name: { en: "Conditional", zh: "有条件" }, gloss: { en: "Systems run routine loops; humans handle exceptions.", zh: "系统运行常规回路；人处理例外。" } },
  { lvl: "L3", name: { en: "High autonomy", zh: "高度自主" }, gloss: { en: "Most operations self-run; humans set goals and audit.", zh: "多数运营自行运转；人设定目标并审计。" } },
  { lvl: "L4", name: { en: "Supervised planetary", zh: "受监督的行星级" }, gloss: { en: "Coupled systems self-coordinate; oversight is strategic.", zh: "耦合系统自我协调；监督是战略性的。" } },
  { lvl: "L5", name: { en: "Autonomous operating layer", zh: "自主操作层" }, gloss: { en: "The system runs itself end to end. The deepest governance question.", zh: "系统端到端自行运行。最深的治理之问。" } },
];

/* ============================================================
   §9 — INTERPLANETARY EXPANSION (InterplanetaryLadder) + FUTURES
   ============================================================ */
export type Ring = { key: string; name: Bi; dist: Bi; horizon: Bi; gloss: Bi; accent: string };
export const EXPANSION_RINGS: Ring[] = [
  { key: "surface", name: { en: "Earth surface", zh: "地球表面" }, dist: { en: "0 km", zh: "0公里" }, horizon: { en: "milliseconds", zh: "毫秒" }, gloss: { en: "One biosphere, one grid, the only place operations are fully tested.", zh: "一个生物圈、一张电网，运营被完整检验过的唯一之地。" }, accent: "#34d399" },
  { key: "leo", name: { en: "Low Earth orbit", zh: "近地轨道" }, dist: { en: "~400 km", zh: "约400公里" }, horizon: { en: "milliseconds", zh: "毫秒" }, gloss: { en: "Sensing, signal and timing infrastructure — already congested and contested.", zh: "感知、信号与授时的基础设施——已然拥挤而充满争夺。" }, accent: "#67e8f9" },
  { key: "geo", name: { en: "Geostationary belt", zh: "地球同步带" }, dist: { en: "~36,000 km", zh: "约3.6万公里" }, horizon: { en: "~0.1 sec", zh: "约0.1秒" }, gloss: { en: "Fixed eyes over the planet — weather, comms, broadcast.", zh: "凝视行星的固定之眼——气象、通信、广播。" }, accent: "#22d3ee" },
  { key: "moon", name: { en: "The Moon", zh: "月球" }, dist: { en: "~384,000 km", zh: "约38万公里" }, horizon: { en: "~1.3 sec", zh: "约1.3秒" }, gloss: { en: "A proving ground for closed life support and off-world industry.", zh: "封闭生命支持与地外工业的试验场。" }, accent: "#60a5fa" },
  { key: "mars", name: { en: "Mars", zh: "火星" }, dist: { en: "~225M km", zh: "约2.25亿公里" }, horizon: { en: "3–22 min", zh: "3–22分钟" }, gloss: { en: "Too far for remote control; a settlement must operate itself.", zh: "远到无法遥控；一座定居点，必须自行运营。" }, accent: "#3b82f6" },
  { key: "belt", name: { en: "Asteroid belt", zh: "小行星带" }, dist: { en: "~500M km", zh: "约5亿公里" }, horizon: { en: "tens of min", zh: "数十分钟" }, gloss: { en: "Raw materials for an industry that never returns to a gravity well.", zh: "供给一种从不重返引力井的工业的原料。" }, accent: "#fbbf24" },
  { key: "outer", name: { en: "Outer system", zh: "外太阳系" }, dist: { en: "billions of km", zh: "数十亿公里" }, horizon: { en: "hours", zh: "小时" }, gloss: { en: "Coordination across light-hours — fully autonomous, barely supervised.", zh: "跨越光时的协调——完全自主，几乎无从监督。" }, accent: "#fcd34d" },
];

export type Future = { name: Bi; horizon: Bi; desc: Bi; accent: string };
export const FUTURES: Future[] = [
  { name: { en: "Planetary digital twin", zh: "行星数字孪生" }, horizon: { en: "this decade", zh: "本十年" }, desc: { en: "A live, data-fed model of Earth's systems to test decisions before they touch reality.", zh: "一个由数据实时喂养的地球系统模型，在决策触及现实前先行检验。" }, accent: "#60a5fa" },
  { name: { en: "Software-defined grid", zh: "软件定义电网" }, horizon: { en: "near", zh: "近期" }, desc: { en: "A planetary energy network that routes electrons the way the internet routes packets.", zh: "一张行星能量网络，像互联网路由数据包那样路由电子。" }, accent: "#fbbf24" },
  { name: { en: "Autonomous logistics", zh: "自主物流" }, horizon: { en: "near", zh: "近期" }, desc: { en: "Self-routing fleets and ports that re-plan the physical economy in real time.", zh: "自我选路的船队与港口，实时重新规划实体经济。" }, accent: "#22d3ee" },
  { name: { en: "Closed-loop habitats", zh: "闭环栖息舱" }, horizon: { en: "mid-century", zh: "本世纪中" }, desc: { en: "Life support that recycles air, water and food — first off-world, then at home.", zh: "回收空气、水与食物的生命支持——先在地外，再回家园。" }, accent: "#34d399" },
  { name: { en: "Orbital industry", zh: "在轨工业" }, horizon: { en: "mid-century", zh: "本世纪中" }, desc: { en: "Manufacturing, power and resources moved off the surface into space.", zh: "把制造、能源与资源，从地表移入太空。" }, accent: "#3b82f6" },
  { name: { en: "Interplanetary internet", zh: "星际互联网" }, horizon: { en: "long", zh: "远期" }, desc: { en: "A delay-tolerant network stitching Earth, Moon and Mars into one fabric.", zh: "一张容延迟网络，把地球、月球与火星缝合为一张织物。" }, accent: "#fcd34d" },
];

/* ============================================================
   META-MODEL — PLANETARY STABILITY (PlanetaryStabilityModel radar)
   regimes scored 0..100
   ============================================================ */
export type StabilityTerm = {
  sym: string; name: Bi; gloss: Bi;
  fragmented: number; industrial: number; global: number; coordinated: number;
};
export const STABILITY_TERMS: StabilityTerm[] = [
  { sym: "E", name: { en: "Energy coordination", zh: "能量协调" }, gloss: { en: "Generating, storing, moving and balancing power across the whole.", zh: "在整体范围内发电、储能、输送与平衡。" }, fragmented: 14, industrial: 58, global: 70, coordinated: 92 },
  { sym: "R", name: { en: "Resource distribution", zh: "资源分配" }, gloss: { en: "Getting food, water and materials to where they are needed.", zh: "把食物、水与物资，送到需要它们的地方。" }, fragmented: 18, industrial: 52, global: 68, coordinated: 88 },
  { sym: "I", name: { en: "Infrastructure reliability", zh: "基础设施可靠性" }, gloss: { en: "How rarely the grids, ports and networks fail — and recover.", zh: "电网、港口与网络多久才失效一次——又能否恢复。" }, fragmented: 20, industrial: 60, global: 74, coordinated: 90 },
  { sym: "B", name: { en: "Ecological balance", zh: "生态平衡" }, gloss: { en: "Staying inside the planet's safe operating boundaries.", zh: "留在行星的安全运营边界之内。" }, fragmented: 78, industrial: 34, global: 30, coordinated: 80 },
  { sym: "S", name: { en: "Information sync", zh: "信息同步" }, gloss: { en: "A shared, timely, trusted picture of the system's state.", zh: "一幅共享、及时、可信的系统状态全景。" }, fragmented: 8, industrial: 44, global: 78, coordinated: 94 },
  { sym: "G", name: { en: "Governance capacity", zh: "治理能力" }, gloss: { en: "Ability to decide and enforce across borders, fast enough.", zh: "足够快地跨边界决策并执行的能力。" }, fragmented: 12, industrial: 50, global: 46, coordinated: 84 },
  { sym: "A", name: { en: "AI coordination", zh: "AI 协调" }, gloss: { en: "Machine systems running loops faster than humans can.", zh: "比人类更快地运行各个回路的机器系统。" }, fragmented: 2, industrial: 18, global: 52, coordinated: 90 },
  { sym: "L", name: { en: "Long-term resilience", zh: "长期韧性" }, gloss: { en: "Absorbing shocks without cascading collapse.", zh: "吸收冲击，而不致级联崩溃。" }, fragmented: 30, industrial: 40, global: 48, coordinated: 86 },
];
export type Regime = { key: "fragmented" | "industrial" | "global" | "coordinated"; label: Bi; color: string };
export const REGIMES: Regime[] = [
  { key: "fragmented", label: { en: "Fragmented (pre-global)", zh: "碎片化（前全球）" }, color: "#586781" },
  { key: "industrial", label: { en: "Industrial-national", zh: "工业—民族国家" }, color: "#f59e0b" },
  { key: "global", label: { en: "Globalized (today)", zh: "全球化（今日）" }, color: "#22d3ee" },
  { key: "coordinated", label: { en: "Coordinated (projected)", zh: "协调化（推想）" }, color: "#60a5fa" },
];

/* ============================================================
   RECURSIVE PLANETARY OPERATIONS ENGINE (PlanetaryOpsRecursion)
   ============================================================ */
export type RecursionLayer = { k: string; name: Bi; scale: Bi; move: Bi; color: string };
export const RECURSION_LAYERS: RecursionLayer[] = [
  { k: "river", name: { en: "River civilization", zh: "大河文明" }, scale: { en: "10⁵ people · one valley", zh: "10⁵人 · 一道河谷" }, move: { en: "Coordinate water, calendar and grain — the first operating system of a society.", zh: "协调水、历法与粮——一个社会最早的操作系统。" }, color: "#34d399" },
  { k: "empire", name: { en: "Empire", zh: "帝国" }, scale: { en: "10⁷ people · a region", zh: "10⁷人 · 一个区域" }, move: { en: "Extend one command over distance with road, coin, law and writing.", zh: "以道路、货币、法律与文字，把一道号令延伸过距离。" }, color: "#fbbf24" },
  { k: "industrial", name: { en: "Industrial system", zh: "工业系统" }, scale: { en: "10⁹ people · a nation", zh: "10⁹人 · 一个国家" }, move: { en: "Synchronise millions to the minute with rail, grid, telegraph and clock.", zh: "以铁路、电网、电报与时钟，把数百万人同步到分钟。" }, color: "#f59e0b" },
  { k: "global", name: { en: "Global networks", zh: "全球网络" }, scale: { en: "10¹⁰ people · the planet", zh: "10¹⁰人 · 整颗行星" }, move: { en: "Couple the world into one market and one feed via containers, jets and the internet.", zh: "经集装箱、喷气机与互联网，把世界耦合进同一市场、同一信息流。" }, color: "#22d3ee" },
  { k: "smart", name: { en: "AI-coordinated civilization", zh: "AI 协调的文明" }, scale: { en: "planet + machines", zh: "行星 + 机器" }, move: { en: "Slide an autonomous operating layer under the loops humans can no longer hold.", zh: "在人类已无法把持的回路之下，垫入一层自主操作系统。" }, color: "#60a5fa" },
  { k: "eco", name: { en: "Planetary ecological management", zh: "行星生态管理" }, scale: { en: "the biosphere", zh: "整个生物圈" }, move: { en: "Actively steer carbon, water and life back inside the safe boundaries.", zh: "主动把碳、水与生命，掌舵回安全边界之内。" }, color: "#3b82f6" },
  { k: "inter", name: { en: "Interplanetary coordination", zh: "星际协调" }, scale: { en: "the solar system", zh: "整个太阳系" }, move: { en: "Run multiple worlds across light-delays — operations with no biosphere to fall back on.", zh: "跨越光延迟地运营多个世界——没有生物圈可作退路的运营。" }, color: "#93c5fd" },
];

/* ============================================================
   §10 — AI PLANETARY ANALYST (PlanetaryAnalyst)
   5 questions × 6 lenses
   ============================================================ */
export type AnalystLens = { key: string; role: Bi; gloss: Bi; accent: string };
export const ANALYST_LENSES: AnalystLens[] = [
  { key: "systems", role: { en: "Systems engineer", zh: "系统工程师" }, gloss: { en: "Feedback, coupling, failure modes.", zh: "反馈、耦合、失效模式。" }, accent: "#60a5fa" },
  { key: "infra", role: { en: "Infrastructure analyst", zh: "基础设施分析师" }, gloss: { en: "Capacity, choke points, maintenance.", zh: "容量、咽喉、维护。" }, accent: "#22d3ee" },
  { key: "climate", role: { en: "Climate coordinator", zh: "气候协调员" }, gloss: { en: "Boundaries, cycles, long delays.", zh: "边界、循环、长延迟。" }, accent: "#34d399" },
  { key: "logistics", role: { en: "Logistics planner", zh: "物流规划师" }, gloss: { en: "Flows, buffers, just-in-time risk.", zh: "流动、缓冲、准时制风险。" }, accent: "#fbbf24" },
  { key: "governance", role: { en: "Governance theorist", zh: "治理理论家" }, gloss: { en: "Incentives, commons, enforcement.", zh: "激励、公地、执行。" }, accent: "#f59e0b" },
  { key: "strategist", role: { en: "Planetary strategist", zh: "行星战略家" }, gloss: { en: "Horizons, resilience, the whole.", zh: "时间视野、韧性、整体。" }, accent: "#93c5fd" },
];
export type AnalystQuestion = { key: string; q: Bi };
export const ANALYST_QUESTIONS: AnalystQuestion[] = [
  { key: "fragile", q: { en: "Why is an efficient planet also a fragile one?", zh: "为何一颗高效的行星，同时也是脆弱的？" } },
  { key: "single", q: { en: "Is Earth becoming a single system — and who runs it?", zh: "地球，是否正成为单一系统——又由谁来运营？" } },
  { key: "ai", q: { en: "Should an AI operating layer run planetary systems?", zh: "该让一层 AI 操作系统来运行行星系统吗？" } },
  { key: "boundary", q: { en: "Can we stay inside the planet's safe boundaries?", zh: "我们能留在行星的安全边界之内吗？" } },
  { key: "collapse", q: { en: "What does coordination failure actually look like?", zh: "协调的失败，实际上是什么样子？" } },
];
export const ANALYST_MATRIX: Record<string, Record<string, Bi>> = {
  fragile: {
    systems: { en: "Efficiency removes slack, and slack is what absorbs shocks. Tightly-coupled systems with no buffers propagate a local fault into a global cascade before anyone can intervene.", zh: "效率移除了冗余，而冗余正是吸收冲击之物。无缓冲的紧耦合系统，会在任何人介入之前，把一个局部故障传播成一场全球级联。" },
    infra: { en: "Optimisation concentrates flows through a few high-capacity nodes — mega-ports, trunk cables, key substations. Each is brutally efficient and a single point of failure.", zh: "优化把流动集中到少数高容量节点——超级港口、骨干光缆、关键变电站。每一个都效率惊人，也都是单点故障。" },
    climate: { en: "A stable climate was the free buffer under everything. As we spend it down, the variance rises — and systems tuned for the old average break against the new extremes.", zh: "稳定的气候，曾是垫在一切之下的免费缓冲。当我们把它花掉，波动便上升——为旧均值调校的系统，会在新极端面前崩坏。" },
    logistics: { en: "Just-in-time holds almost no inventory by design. It is the cheapest possible system and the one least able to absorb a delay — three days of food, then empty shelves.", zh: "准时制在设计上几乎不持有库存。它是可能最廉价的系统，也是最无法吸收延迟的系统——三天的粮食，然后货架见底。" },
    governance: { en: "Efficiency is a private gain; resilience is a public cost. No single actor is paid to hold the buffers, so everyone shaves them — until the shock arrives and no one has any.", zh: "效率是私人收益；韧性是公共代价。没有哪个行为者因持有缓冲而获酬，于是人人削减它——直到冲击来临，而无人尚有余存。" },
    strategist: { en: "The same coupling that lets a good idea spread worldwide in days lets a failure do the same. Efficiency and fragility are two readings of one dial: how tightly the world is bound.", zh: "那种让一个好点子在数日内传遍全球的耦合，也让一场失败如法炮制。效率与脆弱，是同一旋钮的两种读数：世界被绑得有多紧。" },
  },
  single: {
    systems: { en: "It already behaves like one system in places — grids, markets and supply chains share state and feedback. But it has no central controller; it is an emergent whole, not a designed one.", zh: "它在某些地方已表现得像一个系统——电网、市场与供应链共享状态与反馈。但它没有中央控制器；它是涌现的整体，而非被设计的整体。" },
    infra: { en: "The plumbing is increasingly unified: shared standards, protocols and physical networks. The 'who runs it' is distributed across thousands of operators with no master switchboard.", zh: "管路正日益统一：共享的标准、协议与物理网络。「谁来运营」分散于数千名操作者，并无一块总配电盘。" },
    climate: { en: "The atmosphere has always been one system; we just acted as if it weren't. Now every emission is a shared edit to a global variable no one owns and everyone depends on.", zh: "大气一直是一个系统；只是我们装作它不是。如今每一份排放，都是对一个无人拥有、人人依赖的全局变量的共享编辑。" },
    logistics: { en: "Operationally, yes: a part made anywhere can be needed everywhere. The system is run by the aggregate of dispatchers, traders and algorithms optimising their own slice.", zh: "在运营上，是的：任何地方造出的一个零件，可能在任何地方被需要。系统由调度员、交易员与各自优化一隅的算法之总和所运行。" },
    governance: { en: "Technically integrating, politically not. We have planetary systems governed by national institutions — the core mismatch. 'Who runs it' is precisely the unanswered question.", zh: "技术上在整合，政治上则否。我们以民族机构治理着行星系统——这正是那处核心错配。「谁来运营」，恰恰是那个悬而未决之问。" },
    strategist: { en: "Becoming one system is not optional; it is the trend. The open choice is whether it is steered deliberately and accountably, or drifts as an unowned machine no one is responsible for.", zh: "成为一个系统并非可选项；它是趋势。尚开放的选择是：它被审慎而负责地掌舵，还是作为一台无人拥有、无人负责的机器随波漂流。" },
  },
  ai: {
    systems: { en: "AI is well-suited to the loops humans can't hold — millisecond grid balancing, million-node routing. The danger is opaque coupling: many learning systems interacting in ways no one modelled.", zh: "AI 很适合人类把持不住的回路——毫秒级电网平衡、百万节点选路。危险在于不透明的耦合：众多学习系统以无人建模的方式相互作用。" },
    infra: { en: "It already runs much of the plumbing invisibly. The right question is not whether, but at what layer humans keep a hand on the master valves and the off-switch.", zh: "它早已不可见地运行着大量管路。真正的问题不是「是否」，而是：人在哪一层，仍把手按在总阀门与关闭开关上。" },
    climate: { en: "Useful for monitoring and forecasting the biosphere at a resolution humans can't. But the values — what counts as a good climate, and for whom — cannot be delegated to the optimiser.", zh: "对以人类做不到的分辨率监测与预报生物圈，它很有用。但价值判断——什么算好气候、为了谁——无法委托给那个优化器。" },
    logistics: { en: "Autonomous re-planning could turn the brittle just-in-time system into an adaptive one that reroutes around shocks in real time. That is AI's clearest planetary win.", zh: "自主重新规划，能把脆弱的准时制系统，变成一个实时绕开冲击的自适应系统。这是 AI 最清晰的行星级胜利。" },
    governance: { en: "Delegating decisions to a system faster than oversight erodes accountability. The hard design problem is keeping humans meaningfully in command without throttling the speed that made it useful.", zh: "把决策委托给一个快过监督的系统，会侵蚀问责。真正困难的设计问题是：在不扼杀那令其有用之速度的前提下，让人保持有意义的指挥权。" },
    strategist: { en: "An operating layer offers stability beyond human reach and concentration of control beyond human precedent. The goal is leverage with a leash — autonomy bounded by auditable human goals.", zh: "一层操作系统，提供超出人类所及的稳定，也带来超出人类先例的控制集中。目标是带缰绳的杠杆——被可审计的人类目标所限定的自主。" },
  },
  boundary: {
    systems: { en: "Possible but not on the current trajectory. Boundaries have tipping points and long delays, so steering must start before the gauge reads red — counter to how reactive systems behave.", zh: "可能，但不在当前轨迹上。边界有临界点与长延迟，故掌舵必须在仪表读到红色之前就开始——这与被动系统的行为方式相悖。" },
    infra: { en: "It is buildable: clean grids, circular materials, water recycling, restored land. The bottleneck is the rate of deployment, not the existence of the technology.", zh: "它是可建造的：清洁电网、循环材料、水回收、修复的土地。瓶颈在于部署的速率，而非技术的存在与否。" },
    climate: { en: "Several boundaries are already past their safe zone; ozone proves one can be pulled back. Staying inside means treating carbon, nitrogen and biodiversity as managed budgets, not free goods.", zh: "数条边界已越过其安全区；臭氧证明其中之一可被拉回。留在界内，意味着把碳、氮与生物多样性当作受管理的预算，而非免费物品。" },
    logistics: { en: "A circular economy is a logistics problem: closing loops so outputs become inputs. It demands reverse supply chains as sophisticated as the forward ones we already run.", zh: "循环经济是一个物流问题：闭合回路，让输出成为输入。它要求逆向供应链，其精巧程度不亚于我们已在运行的正向供应链。" },
    governance: { en: "This is the commons problem at planetary scale. Without prices, treaties or norms that make the boundary binding, individually rational acts sum to collective overshoot.", zh: "这是行星尺度上的公地问题。若无让边界具约束力的价格、条约或规范，个体理性的行为，加总起来便是集体的超载。" },
    strategist: { en: "Staying inside the boundaries is the definition of operating a planet successfully. It is not an environmental side-quest; it is the main constraint on every other system.", zh: "留在边界之内，正是「成功运营一颗行星」的定义。它不是一项环境支线任务；它是对其他每一个系统的主约束。" },
  },
  collapse: {
    systems: { en: "Rarely a single bang; usually a cascade — one node fails, shifts load to the next, which fails in turn. Resilience is having enough independent paths that no single failure propagates.", zh: "极少是一声巨响；通常是一场级联——一个节点失效，把负载推给下一个，后者随之失效。韧性，是拥有足够多的独立路径，使任何单一失效都不致传播。" },
    infra: { en: "It looks like a blocked strait, a downed cable, a tripped grid, an empty shelf. Mundane, physical, local — until coupling turns the local outage into a systemic one.", zh: "它看起来像一道被堵的海峡、一根被切断的电缆、一张跳闸的电网、一只空荡的货架。平凡、物理、局部——直到耦合，把局部断供变成系统性断供。" },
    climate: { en: "Slow collapse: not one disaster but a rising baseline of failed harvests, displaced people and stressed systems, each individually survivable, together corrosive.", zh: "缓慢的崩溃：不是一场灾难，而是一条不断抬升的基线——歉收、流离、承压的系统，每一桩单独看都可挺过，合在一起却具腐蚀性。" },
    logistics: { en: "Empty shelves and idle factories within days of a severed flow. The visible symptom of an invisible dependency no one had mapped until it broke.", zh: "在一条流动被切断的数日之内，便是空货架与停工的工厂。一种无形依赖的可见症状——在它断裂之前，无人曾为它绘过图。" },
    governance: { en: "It looks like institutions arriving too late and too small for a problem already global — agreeing on the right action a decade after the window to take it cheaply has closed.", zh: "它看起来像：机构对一个早已全球化的问题，到得太晚、来得太小——在能廉价行动的窗口关闭十年之后，才就正确的行动达成一致。" },
    strategist: { en: "Coordination failure is complexity outrunning the capacity to manage it. The race of the century is whether our coordination capacity grows as fast as the complexity we keep creating.", zh: "协调的失败，是复杂度跑赢了管理它的能力。本世纪的赛跑在于：我们的协调能力，是否增长得与我们不断创造的复杂度一样快。" },
  },
};

/* ============================================================
   §10 — BIG QUESTIONS GRID
   ============================================================ */
export type BigQ = { q: Bi; lens: Bi };
export const BIG_QUESTIONS: BigQ[] = [
  { q: { en: "Is humanity an operator or just a passenger of Earth?", zh: "人类，是地球的运营者，还是仅仅是乘客？" }, lens: { en: "We change the planet decisively, but no one is consciously steering the whole.", zh: "我们决定性地改变着行星，却无人在有意识地掌舵整体。" } },
  { q: { en: "Can coordination scale faster than complexity?", zh: "协调，能否比复杂度增长得更快？" }, lens: { en: "The central race of the century — capacity vs. the tangle we keep making.", zh: "本世纪的核心赛跑——能力，对我们不断制造的纠缠。" } },
  { q: { en: "Does a planet need a control room — or just good rules?", zh: "一颗行星需要控制室——还是只需好的规则？" }, lens: { en: "Top-down command vs. emergent order from prices, standards and norms.", zh: "自上而下的命令，对从价格、标准与规范中涌现的秩序。" } },
  { q: { en: "Who is accountable when no one is in charge?", zh: "当无人主管时，由谁来负责？" }, lens: { en: "Distributed systems diffuse responsibility along with control.", zh: "分布式系统，把责任与控制权一同弥散开来。" } },
  { q: { en: "Is sustainability just long-horizon operations?", zh: "可持续，是否只是长时间视野的运营？" }, lens: { en: "Survival reframed as keeping the life-support system in spec, indefinitely.", zh: "把生存，重新框定为：无限期地让生命支持系统保持在规格之内。" } },
  { q: { en: "Will we learn to run Earth before we must run Mars?", zh: "我们会先学会运营地球，还是被迫先运营火星？" }, lens: { en: "The home planet is the rehearsal for every world that follows.", zh: "母星，是此后每一个世界的彩排。" } },
];

/* ticker terms for the telemetry strip */
export const TICKER = {
  en: "ENERGY · GRID · FOOD · WATER · PORTS · SHIPPING LANES · FIBRE · SATELLITES · DATA CENTERS · TREATIES · CARBON CYCLE · BIOSPHERE · DIGITAL TWIN · AUTONOMY · ORBIT · MOON · MARS · COORDINATION · RESILIENCE · ",
  zh: "能量 · 电网 · 粮食 · 水 · 港口 · 航道 · 光纤 · 卫星 · 数据中心 · 条约 · 碳循环 · 生物圈 · 数字孪生 · 自主 · 轨道 · 月球 · 火星 · 协调 · 韧性 · ",
};
