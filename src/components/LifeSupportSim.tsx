"use client";

import { useState, useEffect, useRef } from "react";
import { T, useLang } from "./lang";
import { LIFE_INPUTS, LIFE_SUPPORT_STATS } from "./content";

const DEMAND = 8.1; // B, current population

function computeCapacity(
  yield_: number,
  diet: number,
  water: number,
  waste: number
): number {
  const baseline = 11;
  return (
    (baseline * (yield_ / 100) * (water / 100) * (1 + (waste / 100) * 0.4)) /
    (1 + (diet / 100) * 0.9)
  );
}

function clamp(val: number, min: number, max: number) {
  return Math.min(max, Math.max(min, val));
}

function useAnimatedValue(target: number, speed = 0.12): number {
  const [val, setVal] = useState(target);
  const rafRef = useRef<number | null>(null);
  const valRef = useRef(target);

  useEffect(() => {
    valRef.current = val;
  });

  useEffect(() => {
    const animate = () => {
      const diff = target - valRef.current;
      if (Math.abs(diff) < 0.001) {
        setVal(target);
        return;
      }
      const next = valRef.current + diff * speed;
      setVal(next);
      valRef.current = next;
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [target, speed]);

  return val;
}

export default function LifeSupportSim() {
  const { lang } = useLang();

  // Build initial values from LIFE_INPUTS defaults
  const initialVals = Object.fromEntries(LIFE_INPUTS.map((inp) => [inp.key, inp.def]));
  const [vals, setVals] = useState<Record<string, number>>(initialVals);

  const targetCapacity = computeCapacity(
    vals["yield"],
    vals["diet"],
    vals["water"],
    vals["waste"]
  );
  const capacity = useAnimatedValue(targetCapacity);
  const margin = ((capacity - DEMAND) / DEMAND) * 100;
  const gaugeFill = clamp(capacity / (DEMAND * 1.6), 0, 1);

  let zoneColor = "#34d399"; // verdant / STABLE
  let zoneLabel = { en: "STABLE", zh: "稳定" };
  if (margin < 0) {
    zoneColor = "#f87171";
    zoneLabel = { en: "OVERSHOOT", zh: "超载" };
  } else if (margin < 25) {
    zoneColor = "#fbbf24"; // solar
    zoneLabel = { en: "STRAINED", zh: "紧张" };
  }

  // Per-input contribution bars (each input's partial derivative direction)
  // Show how each slider pushes capacity vs. a neutral midpoint
  const midVals: Record<string, number> = {
    yield: 100,
    diet: 40,
    water: 100,
    waste: 20,
  };
  const neutral = computeCapacity(100, 40, 100, 20);
  const contributions = LIFE_INPUTS.map((inp) => {
    const swapped: Record<string, number> = { ...midVals, [inp.key]: vals[inp.key] };
    const partial = computeCapacity(
      swapped["yield"],
      swapped["diet"],
      swapped["water"],
      swapped["waste"]
    );
    return partial - neutral; // positive = helps capacity
  });

  function setVal(key: string, n: number) {
    setVals((prev) => ({ ...prev, [key]: n }));
  }

  function resetDefaults() {
    setVals(Object.fromEntries(LIFE_INPUTS.map((inp) => [inp.key, inp.def])));
  }

  return (
    <div className="holo rounded-2xl p-5 md:p-7 rise-in">
      {/* Header */}
      <div className="mb-1 label-mono">life-support console · 生命支持控制台</div>
      <h2 className="display text-2xl text-steel-50 mb-5">
        <T v={{ en: "Carrying capacity of a closed planet", zh: "一颗封闭行星的承载力" }} />
      </h2>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* LEFT: sliders */}
        <div className="flex flex-col gap-5">
          {LIFE_INPUTS.map((inp) => (
            <div key={inp.key}>
              <div className="flex items-baseline justify-between mb-1">
                <span className="mono text-[0.72rem] uppercase tracking-wider text-orbit-300">
                  <T v={inp.name} />
                </span>
                <span className="mono text-[0.72rem] text-solar-400">
                  {vals[inp.key]}
                  <span className="text-steel-500 ml-1">
                    <T v={inp.unit} />
                  </span>
                </span>
              </div>
              <input
                type="range"
                min={inp.min}
                max={inp.max}
                value={vals[inp.key]}
                onChange={(e) => setVal(inp.key, Number(e.target.value))}
                className="w-full h-1.5 rounded-full appearance-none"
                style={{ accentColor: "#3b82f6" }}
              />
              <div className="mt-1 text-[0.62rem] text-steel-500 leading-relaxed">
                <T v={inp.gloss} />
              </div>
            </div>
          ))}

          {/* Reset */}
          <button
            onClick={resetDefaults}
            className="mt-1 self-start rounded-full border border-orbit-500/40 px-3.5 py-1.5 mono text-[0.62rem] uppercase tracking-wider text-orbit-300 transition hover:border-orbit-400 hover:bg-orbit-500/10"
          >
            {lang === "zh" ? "重置默认值" : "Reset defaults"}
          </button>

          {/* Contribution breakdown */}
          <div className="mt-1">
            <div className="label-mono mb-2 text-[0.6rem]">
              {lang === "zh" ? "各输入对容量的推力" : "Per-input push on capacity"}
            </div>
            <div className="flex flex-col gap-1.5">
              {LIFE_INPUTS.map((inp, i) => {
                const raw = contributions[i];
                const maxAbs = 6;
                const barW = clamp(Math.abs(raw) / maxAbs, 0, 1) * 100;
                const positive = raw >= 0;
                return (
                  <div key={inp.key} className="flex items-center gap-2">
                    <span className="mono text-[0.6rem] text-steel-400 w-20 shrink-0 truncate">
                      <T v={inp.name} />
                    </span>
                    {/* Bar */}
                    <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.05)" }}>
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${barW}%`,
                          background: positive ? "#34d399" : "#f87171",
                          opacity: 0.8,
                        }}
                      />
                    </div>
                    <span
                      className="mono text-[0.6rem] w-10 text-right"
                      style={{ color: positive ? "#34d399" : "#f87171" }}
                    >
                      {raw >= 0 ? "+" : ""}
                      {raw.toFixed(1)}B
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT: readout */}
        <div className="flex flex-col gap-5">
          {/* Big capacity number */}
          <div
            className="holo rounded-xl p-5 flex flex-col items-center text-center"
            style={{ borderColor: `${zoneColor}33` }}
          >
            <div className="label-mono mb-1 text-[0.6rem]">
              {lang === "zh" ? "可支撑人口" : "supportable population"}
            </div>
            <div
              className="mono font-bold leading-none"
              style={{ fontSize: "3rem", color: zoneColor, transition: "color 0.4s" }}
            >
              {capacity.toFixed(1)}
            </div>
            <div className="mono text-steel-400 text-sm mt-1">
              {lang === "zh" ? "十亿人" : "billion people"}
            </div>

            {/* Reference: current demand */}
            <div className="mt-3 flex items-center gap-2 text-[0.67rem]">
              <span
                className="inline-block w-3 h-0.5 rounded-full"
                style={{ background: "#60a5fa" }}
              />
              <span className="text-steel-400">
                {lang === "zh" ? "当前人口 " : "current demand "}
                <span className="mono text-azure-500" style={{ color: "#60a5fa" }}>8.1B</span>
              </span>
            </div>
          </div>

          {/* Stability gauge */}
          <div className="holo rounded-xl p-5">
            <div className="label-mono mb-3 text-[0.6rem]">
              {lang === "zh" ? "稳定裕量" : "stability margin"}
            </div>

            {/* Gauge bar */}
            <div className="relative h-5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
              <div
                className="absolute inset-y-0 left-0 rounded-full transition-all duration-500"
                style={{
                  width: `${gaugeFill * 100}%`,
                  background: zoneColor,
                  opacity: 0.75,
                  boxShadow: `0 0 12px ${zoneColor}88`,
                }}
              />
              {/* Demand tick at 8.1/(8.1*1.6) = 62.5% */}
              <div
                className="absolute inset-y-0 w-0.5 bg-azure-500"
                style={{
                  left: `${(1 / 1.6) * 100}%`,
                  background: "#60a5fa",
                  opacity: 0.9,
                }}
              />
            </div>

            {/* Zone label */}
            <div className="mt-3 flex items-center justify-between">
              <span
                className="mono font-bold text-sm uppercase tracking-widest"
                style={{ color: zoneColor }}
              >
                {lang === "zh" ? zoneLabel.zh : zoneLabel.en}
              </span>
              <span className="mono text-[0.7rem] text-steel-400">
                {lang === "zh" ? "裕量 " : "margin "}
                <span
                  className="font-semibold"
                  style={{ color: zoneColor }}
                >
                  {margin >= 0 ? "+" : ""}{margin.toFixed(1)}%
                </span>
              </span>
            </div>

            {/* Zone guide */}
            <div className="mt-4 flex flex-col gap-1">
              {[
                { color: "#f87171", label: { en: "< 0%  Overshoot / 超载", zh: "< 0%  超载" } },
                { color: "#fbbf24", label: { en: "0–25%  Strained / 紧张", zh: "0–25%  紧张" } },
                { color: "#34d399", label: { en: "> 25%  Stable / 稳定", zh: "> 25%  稳定" } },
              ].map((z) => (
                <div key={z.color} className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ background: z.color }} />
                  <span className="mono text-[0.6rem] text-steel-500">
                    {lang === "zh" ? z.label.zh : z.label.en}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Illustrative note */}
          <p className="text-[0.62rem] text-steel-600 leading-relaxed">
            <T v={{
              en: "Model is illustrative. Actual carrying capacity depends on technology, distribution, and ecological feedbacks not fully captured here.",
              zh: "此模型为示意性。实际承载力取决于技术、分配方式及生态反馈，此处未能完全呈现。",
            }} />
          </p>
        </div>
      </div>

      {/* LIFE_SUPPORT_STATS cards */}
      <div className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-4">
        {LIFE_SUPPORT_STATS.map((stat) => (
          <div key={stat.label.en} className="holo rounded-xl p-4">
            <div
              className="mono text-2xl font-bold tracking-tight"
              style={{ color: stat.accent }}
            >
              <T v={stat.value} />
            </div>
            <div className="display mt-1 text-sm text-steel-200 leading-tight">
              <T v={stat.label} />
            </div>
            <div className="mt-2 text-[0.67rem] leading-relaxed text-steel-500">
              <T v={stat.gloss} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
