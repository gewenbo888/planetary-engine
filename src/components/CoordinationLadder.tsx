"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { T, useLang } from "./lang";
import { COORD_SCALES } from "./content";

const TOTAL = COORD_SCALES.length;
const STEP_MS = 900;

export default function CoordinationLadder() {
  const { lang } = useLang();
  const [mounted, setMounted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const stepRef = useRef(0);

  // Trigger bar animation on mount
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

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
      setActive(stepRef.current);
    }, STEP_MS);
  }, [stopInterval]);

  const handleStep = useCallback(() => {
    stopInterval();
    setPlaying(false);
    stepRef.current = active === null ? 0 : (active + 1) % TOTAL;
    setActive(stepRef.current);
  }, [active, stopInterval]);

  const handlePause = useCallback(() => {
    stopInterval();
    setPlaying(false);
  }, [stopInterval]);

  const handlePlay = useCallback(() => {
    if (active === null) stepRef.current = 0;
    startPlay();
  }, [active, startPlay]);

  useEffect(() => {
    return () => stopInterval();
  }, [stopInterval]);

  const highlighted = hovered !== null ? hovered : active;

  // Log axis ticks: 10^1 .. 10^10
  const axisTicks = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  return (
    <div className="holo rounded-2xl p-5 md:p-7">
      {/* Header */}
      <div className="mb-6">
        <p className="label-mono mb-1 ion-text">
          {lang === "zh" ? "协调尺度 · coordination scale" : "coordination scale · 协调尺度"}
        </p>
        <h2 className="display text-2xl md:text-3xl text-steel-100">
          <T v={{ en: "From the village to the planet", zh: "从村庄，到行星" }} />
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
        {active !== null && (
          <button
            onClick={() => { stopInterval(); setPlaying(false); setActive(null); stepRef.current = 0; }}
            className="rounded-full border border-space-600/60 px-3.5 py-1.5 mono text-[0.62rem] uppercase tracking-wider text-steel-500 transition hover:border-steel-500/60 hover:text-steel-300 ml-auto"
          >
            {lang === "zh" ? "重置" : "Reset"}
          </button>
        )}
      </div>

      {/* Log axis reference */}
      <div className="mb-3 relative h-5 flex items-center">
        <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-steel-700/40 to-transparent" />
        <div className="flex w-full justify-between px-0">
          {axisTicks.map((t) => (
            <div key={t} className="flex flex-col items-center gap-0.5">
              <div className="w-px h-2 bg-steel-700/60" />
              <span className="mono text-[0.5rem] text-steel-600 leading-none">
                10<sup>{t}</sup>
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Ladder rows */}
      <div className="flex flex-col gap-1">
        {COORD_SCALES.map((rung, i) => {
          const isLit = highlighted === i;
          const isDim = highlighted !== null && highlighted !== i;
          const barWidth = mounted ? `${(rung.people / 10) * 100}%` : "0%";

          return (
            <div
              key={rung.key}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => { stopInterval(); setPlaying(false); setActive(i); stepRef.current = i; }}
              className="cursor-pointer rounded-lg px-3 py-2.5 transition-all duration-300"
              style={{
                opacity: isDim ? 0.35 : 1,
                background: isLit ? rung.accent + "14" : "transparent",
                boxShadow: isLit ? `0 0 0 1px ${rung.accent}30` : "none",
              }}
            >
              <div className="flex items-start gap-3 mb-1.5">
                {/* Era */}
                <span
                  className="mono text-[0.6rem] tracking-wider shrink-0 mt-0.5 w-24 text-right"
                  style={{ color: isLit ? rung.accent + "bb" : "#4a6080" }}
                >
                  {rung.era[lang]}
                </span>

                {/* Name + bar + label */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    {/* Dot */}
                    <div
                      className="w-2 h-2 rounded-full shrink-0 transition-all duration-300"
                      style={{
                        background: rung.accent,
                        boxShadow: isLit ? `0 0 8px ${rung.accent}` : "none",
                      }}
                    />
                    {/* Name */}
                    <span
                      className="display text-sm font-semibold transition-colors duration-300"
                      style={{ color: isLit ? rung.accent : "#8ab0cc" }}
                    >
                      {rung.name[lang]}
                    </span>
                  </div>

                  {/* Scale bar */}
                  <div className="relative h-2 rounded-full bg-space-800/80 overflow-hidden mb-1">
                    <div
                      className="absolute inset-y-0 left-0 rounded-full transition-all duration-700 ease-out"
                      style={{
                        width: barWidth,
                        background: isLit
                          ? `linear-gradient(90deg, ${rung.accent}99, ${rung.accent})`
                          : `linear-gradient(90deg, ${rung.accent}44, ${rung.accent}77)`,
                        boxShadow: isLit ? `0 0 6px ${rung.accent}88` : "none",
                      }}
                    />
                    {/* LogLabel at bar end */}
                    <div
                      className="absolute inset-y-0 flex items-center"
                      style={{ left: barWidth }}
                    >
                      <span
                        className="mono text-[0.5rem] ml-1.5 whitespace-nowrap transition-colors duration-300"
                        style={{ color: isLit ? rung.accent : "#4a6080" }}
                      >
                        {rung.logLabel[lang]}
                      </span>
                    </div>
                  </div>

                  {/* Mechanism */}
                  <p
                    className="text-[0.68rem] leading-snug transition-colors duration-300"
                    style={{ color: isLit ? "#c0d8f0" : "#506070" }}
                  >
                    {rung.mechanism[lang]}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Divider */}
      <div className="rule-orbit my-5" />

      {/* Caption */}
      <p className="text-[0.72rem] leading-relaxed text-steel-500 max-w-2xl">
        <T
          v={{
            en: "Each rung is an infrastructure — a new medium through which strangers could act as one nervous system. The ladder did not replace what came before; it ran on top of it. Today's planetary layer sits on every rung below it simultaneously.",
            zh: "每一级横档，都是一种基础设施——一种让陌生人得以像同一套神经系统那样行动的新介质。这道阶梯并非取代在它之前的事物；它是在其之上运行。今日的行星层，同时立于其下每一级横档之上。",
          }}
        />
      </p>
    </div>
  );
}
