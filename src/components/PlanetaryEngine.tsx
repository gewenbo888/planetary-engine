"use client";

import { ReactNode } from "react";
import { LangProvider, LangToggle, T, useLang } from "./lang";
import { SECTIONS, FUTURES, BIG_QUESTIONS, TICKER } from "./content";
import PlanetField from "./PlanetField";
import CoordinationLadder from "./CoordinationLadder";
import PlanetaryMetabolism from "./PlanetaryMetabolism";
import LifeSupportSim from "./LifeSupportSim";
import LogisticsNetwork from "./LogisticsNetwork";
import DigitalNervousSystem from "./DigitalNervousSystem";
import CoordinationGame from "./CoordinationGame";
import PlanetaryBoundaries from "./PlanetaryBoundaries";
import AutonomyStack from "./AutonomyStack";
import InterplanetaryLadder from "./InterplanetaryLadder";
import PlanetaryStabilityModel from "./PlanetaryStabilityModel";
import PlanetaryOpsRecursion from "./PlanetaryOpsRecursion";
import PlanetaryAnalyst from "./PlanetaryAnalyst";

const VIS: Record<string, ReactNode> = {
  origin: <CoordinationLadder />,
  energy: <PlanetaryMetabolism />,
  food: <LifeSupportSim />,
  logistics: <LogisticsNetwork />,
  information: <DigitalNervousSystem />,
  governance: <CoordinationGame />,
  climate: <PlanetaryBoundaries />,
  ai: <AutonomyStack />,
  space: (
    <div className="space-y-8">
      <InterplanetaryLadder />
      <FuturesGrid />
    </div>
  ),
  synthesis: (
    <div className="space-y-8">
      <PlanetaryAnalyst />
      <QuestionsGrid />
    </div>
  ),
};

function Header() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between border-b border-orbit-500/12 bg-space-950/80 px-5 py-3 backdrop-blur md:px-9">
      <div className="flex items-center gap-3">
        <svg viewBox="0 0 32 32" className="h-8 w-8">
          <circle cx="16" cy="16" r="6.4" fill="none" stroke="#3b82f6" strokeWidth="1.4" />
          <path d="M9.6 16 a6.4 6.4 0 0 1 12.8 0" fill="none" stroke="#22d3ee" strokeWidth="1.2" opacity="0.85" />
          <circle cx="16" cy="16" r="2.1" fill="#fbbf24" />
          <ellipse cx="16" cy="16" rx="11.2" ry="4.3" fill="none" stroke="#67e8f9" strokeWidth="1" opacity="0.8" transform="rotate(28 16 16)" />
          <circle cx="25.4" cy="10.6" r="1.5" fill="#34d399" />
        </svg>
        <div className="leading-tight">
          <div className="display text-base text-steel-50">Planetary Operations</div>
          <div className="zh text-[0.6rem] text-steel-500">行星运营引擎</div>
        </div>
      </div>
      <nav className="hidden gap-5 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-steel-500 xl:flex">
        <a href="#origin" className="hover:text-orbit-400">Origin</a>
        <a href="#energy" className="hover:text-orbit-400">Energy</a>
        <a href="#food" className="hover:text-orbit-400">Life-Support</a>
        <a href="#logistics" className="hover:text-orbit-400">Logistics</a>
        <a href="#information" className="hover:text-orbit-400">Information</a>
        <a href="#governance" className="hover:text-orbit-400">Governance</a>
        <a href="#climate" className="hover:text-orbit-400">Biosphere</a>
        <a href="#ai" className="hover:text-orbit-400">AI</a>
        <a href="#space" className="hover:text-orbit-400">Space</a>
      </nav>
      <div className="flex items-center gap-3">
        <LangToggle />
        <a href="https://psyverse.fun" className="hidden font-mono text-[0.58rem] uppercase tracking-[0.18em] text-ion-400 hover:text-orbit-400 sm:block">← Psyverse</a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="absolute inset-0 z-0 opacity-95"><PlanetField /></div>
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-space-950/20 via-transparent to-space-950" />
      <div className="relative z-20 mx-auto w-full max-w-6xl px-6 md:px-12">
        <div className="label-mono">Psyverse · An atlas of planetary operations</div>
        <div className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-steel-500">
          EN · 中文 · river civilizations → empires → industry → global networks → AI-coordinated worlds → interplanetary
        </div>
        <h1 className="display mt-6 text-5xl leading-[0.96] text-steel-50 md:text-8xl">
          Planetary <span className="orbit-text">Operations</span>
        </h1>
        <h2 className="zh mt-3 text-3xl text-steel-200 md:text-5xl">行星运营引擎</h2>

        <p className="mt-9 max-w-2xl text-lg leading-relaxed text-steel-100 md:text-xl">
          <T v={{
            en: "Civilization is no longer merely a collection of nations. It is becoming a planetary-scale operating system — energy networks, logistics, communication, ecological management, AI coordination, and billions of interconnected humans. This is the story of how a species is learning to stop merely living on a planet, and start operating one.",
            zh: "文明，已不再仅仅是一堆国家的集合。它正在成为一套行星尺度的操作系统——能量网络、物流、通信、生态管理、AI 协调，以及数十亿相互连接的人类。这，是关于一个物种如何学着不再仅仅栖居于一颗行星，而开始运营一颗行星的故事。",
          }} />
        </p>

        <div className="mt-10 max-w-2xl holo rounded-lg p-6">
          <div className="label-mono">Central thesis · 核心论点</div>
          <p className="mt-3 text-xl leading-relaxed text-steel-50 md:text-2xl">
            <T v={{
              en: "As civilization scales, Earth increasingly functions like one interconnected machine: a biosphere-computation network, a planetary metabolism. The future may hinge on whether we can operate it as a stable, adaptive, intelligent system before complexity overwhelms our capacity to coordinate.",
              zh: "随着文明扩展，地球越来越像一台相互连接的机器在运转：一张生物圈—计算网络，一套行星代谢。未来或许取决于：在复杂度压垮我们的协调能力之前，我们能否把它作为一个稳定、自适应、智能的系统来运营。",
            }} />
          </p>
        </div>

        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-steel-500">
          <span>10 systems · 十大系统</span>
          <span>live coordination sims · 实时协调模拟</span>
          <span>energy · food · logistics · climate · AI · orbit</span>
        </div>
      </div>
    </section>
  );
}

function SectionBlock({ num, id, title, sub, body, vis }: { num: string; id: string; title: any; sub: any; body: any; vis?: ReactNode }) {
  return (
    <section id={id} className="relative border-t border-orbit-500/8 px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-baseline gap-4">
          <span className="display text-5xl text-orbit-500/25">{num}</span>
          <div>
            <h2 className="display text-4xl text-steel-50 md:text-5xl"><T v={title} /></h2>
            <h3 className="mt-1 text-lg text-ion-400"><T v={sub} /></h3>
          </div>
        </div>
        <div className="mt-5 h-px rule-orbit opacity-50" />
        <p className="mt-8 max-w-3xl text-lg leading-relaxed text-steel-200"><T v={body} /></p>
        {vis && <div className="mt-12">{vis}</div>}
      </div>
    </section>
  );
}

function sectionProps(id: string) {
  const s = SECTIONS.find((x) => x.id === id)!;
  return { num: s.num, id: s.id, title: s.title, sub: s.sub, body: s.body };
}

/* ---- Section 9 : future planetary systems grid ---- */
function FuturesGrid() {
  const { lang } = useLang();
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {FUTURES.map((f, i) => (
        <div key={i} className="holo rounded-xl p-5" style={{ borderTopColor: f.accent, borderTopWidth: 2 }}>
          <div className="flex items-center justify-between">
            <span className={`display text-lg text-steel-50 ${lang === "zh" ? "zh" : ""}`}><T v={f.name} /></span>
            <span className="font-mono text-[0.55rem] uppercase tracking-wider" style={{ color: f.accent }}><T v={f.horizon} /></span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-steel-300"><T v={f.desc} /></p>
        </div>
      ))}
    </div>
  );
}

/* ---- Section 10 : big questions ---- */
function QuestionsGrid() {
  const { lang } = useLang();
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {BIG_QUESTIONS.map((q, i) => (
        <div key={i} className="holo flex gap-4 rounded-xl p-5">
          <span className="mono shrink-0 text-2xl text-ion-400/60">{String(i + 1).padStart(2, "0")}</span>
          <div>
            <div className={`text-base leading-snug text-steel-50 ${lang === "zh" ? "zh" : "display"}`}><T v={q.q} /></div>
            <p className="mt-2 font-mono text-[0.68rem] leading-relaxed text-ion-400/80"><T v={q.lens} /></p>
          </div>
        </div>
      ))}
    </div>
  );
}

function Body() {
  const { lang } = useLang();
  return (
    <main className="relative bg-space-950 text-steel-100">
      <Header />
      <Hero />

      <div className="grid-bg border-y border-orbit-500/12 bg-space-900/60 py-2.5 overflow-hidden">
        <div className="whitespace-nowrap font-mono text-[0.65rem] uppercase tracking-[0.3em] text-ion-400/70 ticker inline-block">
          {(lang === "zh" ? TICKER.zh : TICKER.en).repeat(2)}
        </div>
      </div>

      {SECTIONS.map((s) => (
        <SectionBlock key={s.id} {...sectionProps(s.id)} vis={VIS[s.id]} />
      ))}

      {/* Meta-model */}
      <section id="model" className="relative border-t border-orbit-500/8 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="label-mono">Meta-model · 元模型</div>
          <h2 className="display mt-3 text-4xl text-steel-50 md:text-5xl">
            <T v={{ en: "The anatomy of planetary stability", zh: "行星稳定性的解剖" }} />
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-steel-200">
            <T v={{
              en: "If a civilization's survival is a product of how well it operates its world, then a fragmented past, an industrial present and any future we can imagine are just different weightings of the same eight terms. Compare their profiles and 'progress' resolves into something measurable: which terms a civilization has learned to coordinate.",
              zh: "如果一个文明的存续，是它运营自身世界之能力的乘积，那么碎片化的过去、工业化的当下，乃至我们能想象的任何未来，都不过是同样八个项的不同加权。比较它们的剖面，「进步」便消解为某种可被测量之物：一个文明，已经学会协调哪些项。",
            }} />
          </p>
          <div className="mt-12"><PlanetaryStabilityModel /></div>
        </div>
      </section>

      {/* Recursive engine */}
      <section id="recursion" className="relative border-t border-orbit-500/8 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="label-mono">Recursive engine · 递归引擎</div>
          <h2 className="display mt-3 text-4xl text-steel-50 md:text-5xl">
            <T v={{ en: "Run the engine, scale by scale", zh: "逐尺度地，运行这台引擎" }} />
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-steel-200">
            <T v={{
              en: "The same move repeats from the first irrigated valley to a multi-planet civilization: sense the system's state, coordinate flows of energy and matter, and hold a structure together against entropy. Each rung manages a larger whole across a longer delay. Let it run.",
              zh: "同一个动作，从第一道被灌溉的河谷，到一个多行星文明，不断重复：感知系统的状态，协调能量与物质的流动，并维系一个结构、对抗熵。每一级，都在跨越更长的延迟、管理一个更大的整体。让它运行起来。",
            }} />
          </p>
          <div className="mt-12"><PlanetaryOpsRecursion /></div>
        </div>
      </section>

      {/* Closing */}
      <section className="relative border-t border-orbit-500/8 px-6 py-32 md:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="display text-4xl leading-snug text-steel-50 md:text-6xl">
            <T v={{ en: "Humanity is learning to stop living on a planet, and start operating one.", zh: "人类正在学着：不再栖居于一颗行星，而开始运营一颗行星。" }} />
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-steel-300">
            <T v={{
              en: "From the river valley to the orbital constellation, the project has always been the same: coordinate energy, matter and information across a larger whole than any one mind can hold. We have built a planetary-scale operating system almost by accident — through markets, machines and institutions that no one designed and no one runs. Whether it stabilises into something intelligent and resilient, or fragments under its own complexity, is the unfinished work of this century. Operating a planet is not a metaphor. It is the job.",
              zh: "从河谷到在轨星座，这项工程始终如一：在一个大过任何单一心智所能把持的整体之上，协调能量、物质与信息。我们几乎是在无意间，建起了一套行星尺度的操作系统——通过无人设计、也无人运营的市场、机器与制度。它究竟会稳定为某种智能而有韧性之物，还是在自身的复杂度之下碎裂，是本世纪那项尚未完成的工作。运营一颗行星，并非比喻。它就是那份工作。",
            }} />
          </p>
          <div className="mx-auto mt-10 max-w-xl rounded-lg border border-ion-500/25 bg-space-900/60 p-5">
            <p className="text-xs leading-relaxed text-steel-500">
              <T v={{
                en: "An educational synthesis of systems engineering, infrastructure theory, ecology, economics, climate science and civilization studies. Simulations are illustrative simplifications, not exact models of the world; figures are order-of-magnitude. It states open questions as open.",
                zh: "一份融合系统工程、基础设施理论、生态学、经济学、气候科学与文明研究的教育性综述。文中的模拟为示意性的简化，并非世界的精确模型；数字为数量级估计。它把悬而未决的问题，如实陈述为悬而未决。",
              }} />
            </p>
          </div>
          <div className="mx-auto mt-12 h-px w-40 rule-orbit" />
          <p className="mt-6 font-mono text-[0.6rem] uppercase tracking-[0.4em] text-ion-400/70">
            Planetary Operations Engine · 行星运营引擎 · Psyverse · 2026
          </p>
        </div>
      </section>

      <footer className="border-t border-orbit-500/12 bg-space-950 px-6 py-16 md:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-3">
          <div>
            <div className="display text-xl text-steel-50">Planetary Operations Engine</div>
            <div className="zh mt-1 text-sm text-steel-300">行星运营引擎</div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-steel-500">
              <T v={{ en: "The nature of planetary management, civilizational coordination, resource systems, and global infrastructure.", zh: "行星管理、文明协调、资源系统与全球基础设施的本质。" }} />
            </p>
          </div>
          <div>
            <div className="label-mono">Systems · 系统</div>
            <ul className="mt-4 space-y-1.5 font-mono text-[0.65rem] uppercase tracking-[0.15em] text-steel-500">
              {SECTIONS.slice(0, 6).map((s) => (
                <li key={s.id}><a href={`#${s.id}`} className="hover:text-orbit-400">{s.num} · <T v={s.title} /></a></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="label-mono">Companion archives</div>
            <ul className="mt-4 space-y-1.5 text-sm text-steel-300">
              <li><a href="https://energy-engine.psyverse.fun" className="hover:text-ion-300">Energy Engine · 能量引擎</a></li>
              <li><a href="https://carbon-capture-engine.psyverse.fun" className="hover:text-ion-300">Carbon Capture Engine · 碳捕集引擎</a></li>
              <li><a href="https://electric-civilization.psyverse.fun" className="hover:text-ion-300">Electric Civilization · 电力文明</a></li>
              <li className="pt-3"><a href="https://psyverse.fun" className="text-ion-400 hover:text-orbit-300">↩ All Psyverse archives</a></li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-12 h-px max-w-7xl rule-orbit" />
        <div className="mx-auto mt-6 flex max-w-7xl items-center justify-between text-[0.58rem] uppercase tracking-[0.3em] text-steel-500">
          <div>© 2026 Gewenbo · Psyverse</div>
          <div>EN · 中文 · educational</div>
        </div>
      </footer>
    </main>
  );
}

export default function PlanetaryEngine() {
  return (
    <LangProvider>
      <Body />
    </LangProvider>
  );
}
