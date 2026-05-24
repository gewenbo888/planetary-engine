"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { T, useLang } from "./lang";
import { RECURSION_LAYERS } from "./content";

const TOTAL = RECURSION_LAYERS.length;
const STEP_MS = 950;

export default function PlanetaryOpsRecursion() {
  const { lang } = useLang();
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState<number | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const stepRef = useRef(0);

  const stopInterval = useCallback(() => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const startPlay = useCallback(() => {
    stopInterval();
    setPlaying(true);
    intervalRef.current = setInterval(() => {
      stepRef.current = (stepRef.current + 1) % TOTAL;
      setCurrent(stepRef.current);
    }, STEP_MS);
  }, [stopInterval]);

  const handleStep = useCallback(() => {
    stopInterval();
    setPlaying(false);
    stepRef.current = current === null ? 0 : (current + 1) % TOTAL;
    setCurrent(stepRef.current);
  }, [current, stopInterval]);

  const handlePause = useCallback(() => {
    stopInterval();
    setPlaying(false);
  }, [stopInterval]);

  const handlePlay = useCallback(() => {
    if (current === null) stepRef.current = 0;
    startPlay();
  }, [current, startPlay]);

  const handleReset = useCallback(() => {
    stopInterval();
    setPlaying(false);
    setCurrent(null);
    stepRef.current = 0;
  }, [stopInterval]);

  useEffect(() => {
    return () => stopInterval();
  }, [stopInterval]);

  // Number of lit rows: all from 0..current (inclusive)
  const litUpto = current !== null ? current : -1;

  // Vertical connector height: spans from row 0 center to current row center
  // Each row is ~72px tall, center offset ~18px from top
  const ROW_H = 72;
  const DOT_OFFSET = 18;
  const connectorHeight =
    litUpto >= 0 ? litUpto * ROW_H + DOT_OFFSET * 2 : 0;

  const opLabel = lang === "zh" ? "运营：" : "operation:";

  return (
    <div className="holo rounded-2xl p-5 md:p-7">
      {/* Header */}
      <div className="mb-6">
        <p className="label-mono mb-1 ion-text">
          {lang === "zh"
            ? "递归行星运营引擎 · recursive planetary operations engine"
            : "recursive planetary operations engine · 递归行星运营引擎"}
        </p>
        <h2 className="display text-2xl md:text-3xl text-steel-100">
          <T v={{ en: "One operation, every scale", zh: "同一种运营，每一种尺度" }} />
        </h2>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-2 mb-7">
        <button
          onClick={handlePlay}
          disabled={playing}
          className="rounded-full border border-orbit-500/40 px-3.5 py-1.5 mono text-[0.62rem] uppercase tracking-wider text-orbit-300 transition hover:border-orbit-400 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {lang === "zh" ? "播放" : "Play"}
        </button>
        <button
          onClick={handleStep}
          className="rounded-full border border-orbit-500/40 px-3.5 py-1.5 mono text-[0.62rem] uppercase tracking-wider text-orbit-300 transition hover:border-orbit-400"
        >
          {lang === "zh" ? "步进" : "Step"}
        </button>
        <button
          onClick={handlePause}
          disabled={!playing}
          className="rounded-full border border-orbit-500/40 px-3.5 py-1.5 mono text-[0.62rem] uppercase tracking-wider text-orbit-300 transition hover:border-orbit-400 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {lang === "zh" ? "暂停" : "Pause"}
        </button>
        {current !== null && (
          <button
            onClick={handleReset}
            className="rounded-full border border-space-600/60 px-3.5 py-1.5 mono text-[0.62rem] uppercase tracking-wider text-steel-500 transition hover:border-steel-500/60 hover:text-steel-300 ml-auto"
          >
            {lang === "zh" ? "重置" : "Reset"}
          </button>
        )}
      </div>

      {/* Layer rows with vertical connector */}
      <div className="relative">
        {/* Vertical connector line (left gutter, offset 19px = dot center) */}
        <div
          className="absolute left-[19px] top-[18px] w-px transition-all duration-500 ease-out"
          style={{
            height: `${connectorHeight}px`,
            background:
              litUpto >= 0
                ? `linear-gradient(to bottom, ${RECURSION_LAYERS[0].color}88, ${RECURSION_LAYERS[Math.min(litUpto, TOTAL - 1)].color}88)`
                : "transparent",
          }}
        />

        <div className="flex flex-col gap-0">
          {RECURSION_LAYERS.map((layer, i) => {
            const isLit = i <= litUpto;
            const isCurrent = i === current;
            const isDim = litUpto >= 0 && !isLit;

            const rowNum = String(i + 1).padStart(2, "0");

            return (
              <div
                key={layer.k}
                className="relative flex items-start gap-3 px-2 py-3 rounded-lg cursor-pointer transition-all duration-300"
                style={{
                  opacity: isDim ? 0.32 : 1,
                  background: isCurrent
                    ? layer.color + "22"
                    : isLit
                    ? layer.color + "10"
                    : "transparent",
                  boxShadow: isCurrent ? `0 0 0 1px ${layer.color}38` : "none",
                }}
                onClick={() => {
                  stopInterval();
                  setPlaying(false);
                  stepRef.current = i;
                  setCurrent(i);
                }}
              >
                {/* Index */}
                <span
                  className="mono text-[0.6rem] tracking-widest shrink-0 mt-0.5 w-5 text-right"
                  style={{ color: isLit ? layer.color + "99" : "#344455" }}
                >
                  {rowNum}
                </span>

                {/* Dot */}
                <div className="shrink-0 mt-1 flex items-center justify-center">
                  <div
                    className="w-3 h-3 rounded-full border-2 transition-all duration-300"
                    style={{
                      borderColor: layer.color,
                      background: isLit ? layer.color : "transparent",
                      boxShadow: isCurrent
                        ? `0 0 10px ${layer.color}, 0 0 3px ${layer.color}`
                        : isLit
                        ? `0 0 5px ${layer.color}66`
                        : "none",
                    }}
                  />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  {/* Name + Scale */}
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 mb-1">
                    <span
                      className="display text-sm font-semibold transition-colors duration-300"
                      style={{ color: isLit ? layer.color : "#506070" }}
                    >
                      {layer.name[lang]}
                    </span>
                    <span
                      className="mono text-[0.58rem] tracking-wider transition-colors duration-300"
                      style={{ color: isLit ? "#7a9ab8" : "#344455" }}
                    >
                      {layer.scale[lang]}
                    </span>
                  </div>

                  {/* Move */}
                  <p
                    className="text-[0.68rem] leading-snug transition-colors duration-300"
                    style={{ color: isLit ? "#b0cce4" : "#3a5060" }}
                  >
                    <span
                      className="mono text-[0.55rem] uppercase tracking-wider mr-1"
                      style={{ color: isLit ? layer.color + "99" : "#2a3e50" }}
                    >
                      {opLabel}
                    </span>
                    {layer.move[lang]}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Divider */}
      <div className="rule-orbit my-5" />

      {/* Closing bilingual paragraph */}
      <p className="text-[0.72rem] leading-relaxed text-steel-500 max-w-2xl">
        <T
          v={{
            en: "The same move recurses at every scale: sense the state, coordinate flows of energy and matter and information, hold a structure against entropy, pass capacity up to the next layer. One irrigated valley does it for a thousand farmers. A planetary ecological system does it for the biosphere. An interplanetary civilization does it across light-delays, with no biosphere to fall back on. The operation is the same. Only the stakes and the lag change.",
            zh: "同一种运营，在每一种尺度上递归：感知状态，协调能量、物质与信息的流动，让一个结构对抗熵，把能力传递给上一层。一道灌溉的河谷，为一千位农民如此运营。一个行星生态系统，为整个生物圈如此运营。一个星际文明，在光延迟之间如此运营，没有生物圈可作退路。运营是同一种运营。只有赌注与延迟，在改变。",
          }}
        />
      </p>
    </div>
  );
}
