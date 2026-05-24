"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { T, useLang } from "./lang";
import { COORD_CHALLENGES, GOV_TOOLS } from "./content";

const N_ACTORS = 18;
const RING_ACTORS = N_ACTORS;

// Sigmoid function
function sigmoid(x: number): number {
  return 1 / (1 + Math.exp(-x));
}

// Deterministic initial state (a fixed scattered pattern, ~50% cooperating).
// Must be deterministic so server and client render identically (no hydration
// mismatch); the simulation randomizes it once the user presses play.
function initActors(): { coop: boolean }[] {
  return Array.from({ length: N_ACTORS }, (_, i) => ({ coop: ((i * 73 + 17) % 100) >= 55 }));
}

// Compute angle for actor i in a ring
function actorAngle(i: number): number {
  return (i / RING_ACTORS) * 2 * Math.PI - Math.PI / 2;
}

export default function CoordinationGame() {
  const { lang } = useLang();

  const [activeChallengeKey, setActiveChallengeKey] = useState<string>(
    COORD_CHALLENGES[0].key
  );
  const [investment, setInvestment] = useState<number>(40);
  const [running, setRunning] = useState<boolean>(false);
  const [actors, setActors] = useState<{ coop: boolean }[]>(initActors);
  const [globalCoop, setGlobalCoop] = useState<number>(
    () => initActors().filter((a) => a.coop).length / N_ACTORS
  );
  const [smoothedCoop, setSmoothedCoop] = useState<number>(globalCoop);
  const [tick, setTick] = useState<number>(0);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const actorsRef = useRef(actors);
  const investmentRef = useRef(investment);
  const challengeRef = useRef(activeChallengeKey);

  // Keep refs in sync
  useEffect(() => { actorsRef.current = actors; }, [actors]);
  useEffect(() => { investmentRef.current = investment; }, [investment]);
  useEffect(() => { challengeRef.current = activeChallengeKey; }, [activeChallengeKey]);

  const challenge = COORD_CHALLENGES.find((c) => c.key === activeChallengeKey)!;

  const stepSim = useCallback(() => {
    const inv = investmentRef.current / 100;
    const ch = COORD_CHALLENGES.find((c) => c.key === challengeRef.current)!;
    const difficulty = ch.difficulty;

    setActors((prev) => {
      const coopCount = prev.filter((a) => a.coop).length;
      const globalCoopLevel = coopCount / N_ACTORS;

      const k = 5.5;
      const spill = 2.2;
      const d = 4.8;
      const noise = 0.8;

      const next = prev.map((actor) => {
        // Core cooperation probability
        const logit =
          inv * k +
          globalCoopLevel * spill -
          difficulty * d +
          (Math.random() - 0.5) * noise * 2;
        const pCoop = sigmoid(logit);

        // Stochastic flip: each actor has some probability of switching toward pCoop
        const flip = Math.random();
        if (actor.coop && flip < (1 - pCoop) * 0.35) {
          return { coop: false };
        }
        if (!actor.coop && flip < pCoop * 0.35) {
          return { coop: true };
        }
        return actor;
      });

      const newCoopCount = next.filter((a) => a.coop).length;
      const raw = newCoopCount / N_ACTORS;
      setGlobalCoop(raw);
      setSmoothedCoop((s) => s * 0.7 + raw * 0.3);
      setTick((t) => t + 1);
      return next;
    });
  }, []);

  // Start / stop interval
  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(stepSim, 320);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running, stepSim]);

  // Reset when challenge changes
  function resetSim() {
    setRunning(false);
    const fresh = initActors();
    setActors(fresh);
    const g = fresh.filter((a) => a.coop).length / N_ACTORS;
    setGlobalCoop(g);
    setSmoothedCoop(g);
    setTick(0);
  }

  function handleChallengeSelect(key: string) {
    setActiveChallengeKey(key);
    resetSim();
  }

  // Outcome text
  let outcomeColor = "#34d399";
  let outcomeLabel = { en: "Coordinated", zh: "已协调" };
  let outcomeSub = { en: "Nations are cooperating effectively.", zh: "各国正在有效合作。" };
  if (smoothedCoop < 0.4) {
    outcomeColor = "#f87171";
    outcomeLabel = { en: "Fragmenting", zh: "正在碎裂" };
    outcomeSub = { en: "Cooperation is collapsing. Defection dominates.", zh: "合作正在崩溃。背叛占据主导。" };
  } else if (smoothedCoop < 0.7) {
    outcomeColor = "#fbbf24";
    outcomeLabel = { en: "Fragile", zh: "脆弱" };
    outcomeSub = { en: "Partial cooperation — fragile and unstable.", zh: "局部合作——脆弱而不稳定。" };
  } else {
    // strong cooperation
    if (challenge.difficulty > 0.8) {
      outcomeSub = { en: "Rare feat on a hard problem — hard to hold.", zh: "高难度问题上的罕见成就——难以维持。" };
    } else {
      outcomeSub = { en: "Nations are cooperating effectively.", zh: "各国正在有效合作。" };
    }
  }

  // SVG ring layout
  const CX = 180;
  const CY = 180;
  const RING_R = 120;
  const DOT_R = 10;

  return (
    <div className="holo rounded-2xl p-5 md:p-7 rise-in">
      {/* Header */}
      <div className="mb-1 label-mono">coordination simulator · 协调模拟器</div>
      <h2 className="display text-2xl text-steel-50 mb-5">
        <T v={{ en: "Can the world agree in time?", zh: "世界能否及时达成一致？" }} />
      </h2>

      {/* Challenge selector */}
      <div className="flex flex-wrap gap-2 mb-5">
        {COORD_CHALLENGES.map((ch) => (
          <button
            key={ch.key}
            onClick={() => handleChallengeSelect(ch.key)}
            className={`rounded-full border px-3.5 py-1.5 mono text-[0.62rem] uppercase tracking-wider transition ${
              activeChallengeKey === ch.key
                ? "text-steel-50"
                : "border-orbit-500/40 text-orbit-300 hover:border-orbit-400"
            }`}
            style={
              activeChallengeKey === ch.key
                ? { borderColor: ch.accent, background: `${ch.accent}22`, color: ch.accent }
                : {}
            }
          >
            <T v={ch.name} />
          </button>
        ))}
      </div>

      {/* Challenge gloss */}
      <p className="text-[0.7rem] text-steel-400 mb-5 leading-relaxed border-l-2 pl-3" style={{ borderColor: challenge.accent }}>
        <T v={challenge.gloss} />
        <span className="ml-2 mono text-[0.6rem]" style={{ color: challenge.accent }}>
          {lang === "zh" ? "难度 " : "difficulty "}
          {Math.round(challenge.difficulty * 100)}%
        </span>
      </p>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* LEFT: ring sim */}
        <div className="flex flex-col gap-4">
          {/* SVG ring of actors */}
          <div className="holo rounded-xl p-3 flex justify-center" style={{ background: "rgba(3,6,15,0.5)" }}>
            <svg viewBox="0 0 360 360" width={280} height={280} aria-label="Coordination actor ring">
              {/* Ring guides */}
              <circle
                cx={CX}
                cy={CY}
                r={RING_R}
                fill="none"
                stroke="#3b82f6"
                strokeOpacity={0.08}
                strokeWidth={1.5}
                strokeDasharray="3 6"
              />
              <circle cx={CX} cy={CY} r={4} fill="#22d3ee" opacity={0.5} className="pulse" />

              {/* Connection lines (subtle web) */}
              {actors.map((actor, i) => {
                if (!actor.coop) return null;
                const a1 = actorAngle(i);
                const x1 = CX + RING_R * Math.cos(a1);
                const y1 = CY + RING_R * Math.sin(a1);
                // Only draw lines to neighbors
                const j = (i + 1) % N_ACTORS;
                if (!actors[j].coop) return null;
                const a2 = actorAngle(j);
                const x2 = CX + RING_R * Math.cos(a2);
                const y2 = CY + RING_R * Math.sin(a2);
                return (
                  <line
                    key={`line-${i}`}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="#34d399"
                    strokeOpacity={0.18}
                    strokeWidth={1}
                  />
                );
              })}

              {/* Actor dots */}
              {actors.map((actor, i) => {
                const angle = actorAngle(i);
                const x = CX + RING_R * Math.cos(angle);
                const y = CY + RING_R * Math.sin(angle);
                const fillColor = actor.coop ? "#34d399" : "#f87171";
                return (
                  <g key={`actor-${i}`}>
                    {/* Glow for cooperators */}
                    {actor.coop && (
                      <circle
                        cx={x}
                        cy={y}
                        r={DOT_R + 4}
                        fill="#34d399"
                        opacity={0.12}
                      />
                    )}
                    <circle
                      cx={x}
                      cy={y}
                      r={DOT_R}
                      fill={fillColor}
                      opacity={0.88}
                      stroke={fillColor}
                      strokeOpacity={0.5}
                      strokeWidth={1.5}
                      className={actor.coop ? "pulse" : ""}
                      style={{ transition: "fill 0.3s" }}
                    />
                  </g>
                );
              })}

              {/* Center: coop % */}
              <text
                x={CX}
                y={CY - 8}
                textAnchor="middle"
                fill={outcomeColor}
                fontSize={26}
                fontFamily="IBM Plex Mono, monospace"
                fontWeight={700}
                style={{ transition: "fill 0.4s" }}
              >
                {Math.round(smoothedCoop * 100)}%
              </text>
              <text
                x={CX}
                y={CY + 11}
                textAnchor="middle"
                fill="#64748b"
                fontSize={8}
                fontFamily="IBM Plex Mono, monospace"
                letterSpacing="0.12em"
              >
                {lang === "zh" ? "合作率" : "COOPERATING"}
              </text>

              {/* Legend */}
              <circle cx={20} cy={340} r={6} fill="#34d399" opacity={0.85} />
              <text x={31} y={344} fill="#64748b" fontSize={8} fontFamily="IBM Plex Mono, monospace">
                {lang === "zh" ? "合作" : "cooperate"}
              </text>
              <circle cx={110} cy={340} r={6} fill="#f87171" opacity={0.85} />
              <text x={121} y={344} fill="#64748b" fontSize={8} fontFamily="IBM Plex Mono, monospace">
                {lang === "zh" ? "背叛" : "defect"}
              </text>
            </svg>
          </div>

          {/* Controls */}
          <div className="flex gap-2 items-center">
            <button
              onClick={() => setRunning((r) => !r)}
              className={`rounded-full border px-4 py-1.5 mono text-[0.62rem] uppercase tracking-wider transition ${
                running
                  ? "border-solar-400/50 text-solar-400 hover:border-solar-400 bg-solar-400/10"
                  : "border-orbit-500/40 text-orbit-300 hover:border-orbit-400 hover:bg-orbit-500/10"
              }`}
            >
              {running
                ? (lang === "zh" ? "暂停" : "Pause")
                : (lang === "zh" ? "运行" : "Play")}
            </button>
            <button
              onClick={resetSim}
              className="rounded-full border border-orbit-500/40 px-4 py-1.5 mono text-[0.62rem] uppercase tracking-wider text-orbit-300 transition hover:border-orbit-400 hover:bg-orbit-500/10"
            >
              {lang === "zh" ? "重置" : "Reset"}
            </button>
            <span className="mono text-[0.6rem] text-steel-600 ml-2">
              t={tick}
            </span>
          </div>

          {/* Investment slider */}
          <div>
            <div className="flex items-baseline justify-between mb-1">
              <span className="mono text-[0.72rem] uppercase tracking-wider text-orbit-300">
                {lang === "zh" ? "协调投入" : "Coordination investment"}
              </span>
              <span className="mono text-[0.72rem] text-solar-400">{investment}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={investment}
              onChange={(e) => setInvestment(Number(e.target.value))}
              className="w-full h-1.5 rounded-full appearance-none"
              style={{ accentColor: challenge.accent }}
            />
            <div className="flex justify-between text-[0.6rem] text-steel-600 mt-1 mono">
              <span>{lang === "zh" ? "无投入" : "none"}</span>
              <span>{lang === "zh" ? "全力以赴" : "maximum"}</span>
            </div>
          </div>
        </div>

        {/* RIGHT: outcome + tools */}
        <div className="flex flex-col gap-4">
          {/* Global coordination meter */}
          <div className="holo rounded-xl p-5">
            <div className="label-mono mb-2 text-[0.6rem]">
              {lang === "zh" ? "全球协调" : "global coordination"}
            </div>
            <div
              className="mono font-bold text-3xl leading-none mb-3 transition-colors duration-400"
              style={{ color: outcomeColor }}
            >
              {Math.round(smoothedCoop * 100)}%
            </div>

            {/* Gauge bar */}
            <div className="relative h-4 rounded-full overflow-hidden mb-3" style={{ background: "rgba(255,255,255,0.05)" }}>
              <div
                className="absolute inset-y-0 left-0 rounded-full"
                style={{
                  width: `${smoothedCoop * 100}%`,
                  background: outcomeColor,
                  opacity: 0.75,
                  boxShadow: `0 0 10px ${outcomeColor}88`,
                  transition: "width 0.35s, background 0.4s",
                }}
              />
              {/* Threshold marks */}
              <div className="absolute inset-y-0 w-px bg-steel-600" style={{ left: "40%", opacity: 0.5 }} />
              <div className="absolute inset-y-0 w-px bg-steel-600" style={{ left: "70%", opacity: 0.5 }} />
            </div>

            {/* Outcome readout */}
            <div>
              <span
                className="mono font-bold uppercase tracking-widest text-sm"
                style={{ color: outcomeColor }}
              >
                {lang === "zh" ? outcomeLabel.zh : outcomeLabel.en}
              </span>
              <p className="text-[0.67rem] text-steel-400 mt-1 leading-relaxed">
                <T v={outcomeSub} />
              </p>
            </div>

            {/* Threshold guide */}
            <div className="mt-4 flex flex-col gap-1">
              {[
                { color: "#f87171", label: { en: "< 40%  Fragmenting", zh: "< 40%  正在碎裂" } },
                { color: "#fbbf24", label: { en: "40–70%  Fragile", zh: "40–70%  脆弱" } },
                { color: "#34d399", label: { en: "> 70%  Coordinated", zh: "> 70%  已协调" } },
              ].map((zone) => (
                <div key={zone.color} className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ background: zone.color }} />
                  <span className="mono text-[0.6rem] text-steel-500">
                    {lang === "zh" ? zone.label.zh : zone.label.en}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* GOV_TOOLS panel */}
          <div className="holo rounded-xl p-5">
            <div className="label-mono mb-3 text-[0.6rem]">
              {lang === "zh" ? "协调杠杆" : "coordination levers"}
            </div>
            <div className="flex flex-col gap-3">
              {GOV_TOOLS.map((tool, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <div
                    className="mt-0.5 w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ background: ["#60a5fa", "#22d3ee", "#fbbf24", "#34d399"][i], marginTop: "0.4rem" }}
                  />
                  <div>
                    <div className="mono text-[0.7rem] text-steel-200 font-medium">
                      <T v={tool.name} />
                    </div>
                    <div className="text-[0.62rem] text-steel-500 leading-relaxed mt-0.5">
                      <T v={tool.gloss} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Simulation note */}
          <p className="text-[0.62rem] text-steel-600 leading-relaxed">
            <T v={{
              en: "Simulation models 18 nation-actors using a repeated-game sigmoid. Higher difficulty raises defection pressure and noise. Investment represents coordinated deployment of the governance levers above.",
              zh: "模拟以重复博弈 sigmoid 建模 18 个国家行为体。难度越高，背叛压力与噪声越大。投入代表对上方治理杠杆的协调部署。",
            }} />
          </p>
        </div>
      </div>
    </div>
  );
}
