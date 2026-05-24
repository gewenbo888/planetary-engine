"use client";

import { useState, useEffect, useRef } from "react";
import { T, useLang } from "./lang";
import { EXPANSION_RINGS } from "./content";

/* ------------------------------------------------------------------ */
/* Layout constants                                                     */
/* ------------------------------------------------------------------ */
const W = 760;
const H = 480;

// Earth sits bottom-left quadrant
const EX = 145;
const EY = 370;
const EARTH_R = 22;

// Ring radii grow from earth outward; 7 rings
const RING_RADII = [54, 100, 154, 214, 282, 352, 420];

// Control mode by ring index (0-based)
function controlMode(idx: number): "remote" | "supervised" | "autonomous" {
  if (idx <= 2) return "remote";
  if (idx <= 3) return "supervised";
  return "autonomous";
}

const MODE_LABELS = {
  en: { remote: "Remote Control", supervised: "Supervised", autonomous: "Autonomous" },
  zh: { remote: "远程控制", supervised: "有监督", autonomous: "完全自主" },
} as const;

const MODE_COLORS = {
  remote: "#34d399",
  supervised: "#fbbf24",
  autonomous: "#60a5fa",
} as const;

/* Arc geometry: draw a partial ellipse for each ring */
function arcPath(ex: number, ey: number, rx: number, ry: number, startDeg: number, endDeg: number): string {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const sx = ex + rx * Math.cos(toRad(startDeg));
  const sy = ey + ry * Math.sin(toRad(startDeg));
  const ex2 = ex + rx * Math.cos(toRad(endDeg));
  const ey2 = ey + ry * Math.sin(toRad(endDeg));
  const large = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${sx} ${sy} A ${rx} ${ry} 0 ${large} 1 ${ex2} ${ey2}`;
}

/* ------------------------------------------------------------------ */
export default function InterplanetaryLadder() {
  const { lang } = useLang();
  const [selected, setSelected] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [displayIdx, setDisplayIdx] = useState(0);
  const animRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const selectRing = (idx: number) => {
    if (idx === selected) return;
    setAnimating(true);
    setSelected(idx);
    if (animRef.current) clearTimeout(animRef.current);
    animRef.current = setTimeout(() => {
      setDisplayIdx(idx);
      setAnimating(false);
    }, 260);
  };

  useEffect(() => {
    setDisplayIdx(selected);
  }, []);

  useEffect(() => {
    return () => {
      if (animRef.current) clearTimeout(animRef.current);
    };
  }, []);

  const ring = EXPANSION_RINGS[displayIdx];
  const mode = controlMode(displayIdx);
  const modeColor = MODE_COLORS[mode];
  const modeLabel = MODE_LABELS[lang][mode];

  return (
    <div className="holo rounded-2xl p-5 md:p-7">
      {/* Header */}
      <div className="mb-5">
        <p className="label-mono mb-1 solar-text">
          {lang === "zh"
            ? "星际视野 · interplanetary horizon"
            : "interplanetary horizon · 星际视野"}
        </p>
        <h2 className="display text-2xl md:text-3xl text-steel-100">
          <T v={{ en: "The expanding operations horizon", zh: "不断扩张的运营视野" }} />
        </h2>
      </div>

      {/* Ring chip selector */}
      <div className="flex flex-wrap gap-2 mb-5">
        {EXPANSION_RINGS.map((r, i) => {
          const isActive = i === selected;
          return (
            <button
              key={r.key}
              onClick={() => selectRing(i)}
              className="rounded-full border px-3.5 py-1.5 mono text-[0.62rem] uppercase tracking-wider transition"
              style={{
                borderColor: isActive ? r.accent : r.accent + "40",
                color: isActive ? r.accent : "#64748b",
                background: isActive ? r.accent + "18" : "transparent",
                boxShadow: isActive ? `0 0 12px ${r.accent}44` : "none",
              }}
            >
              <T v={r.name} />
            </button>
          );
        })}
      </div>

      {/* Main viz + readout row */}
      <div className="flex flex-col lg:flex-row gap-4 mb-5">
        {/* SVG orbital diagram */}
        <div className="flex-1 min-w-0 overflow-hidden rounded-xl bg-space-950/60 border border-orbit-500/10">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="w-full h-auto"
            aria-label={lang === "zh" ? "星际轨道距离示意图" : "Interplanetary orbital distance diagram"}
          >
            <defs>
              <radialGradient id="earthGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#6ee7b7" stopOpacity="0.9" />
                <stop offset="55%" stopColor="#10b981" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#064e3b" stopOpacity="0.6" />
              </radialGradient>
              <radialGradient id="earthGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#34d399" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
              </radialGradient>
              <filter id="iblur3">
                <feGaussianBlur stdDeviation="3" />
              </filter>
              <filter id="iblur6">
                <feGaussianBlur stdDeviation="6" />
              </filter>
            </defs>

            {/* Stars — static dots */}
            {[
              [60, 40], [120, 90], [200, 20], [300, 60], [420, 30], [550, 80], [680, 25],
              [700, 140], [640, 200], [580, 300], [720, 380], [480, 420], [360, 440],
              [250, 400], [180, 460], [80, 380], [30, 250], [50, 160],
            ].map(([sx, sy], si) => (
              <circle key={si} cx={sx} cy={sy} r={0.8} fill="#e4edf6" opacity={0.25 + (si % 3) * 0.1} />
            ))}

            {/* Orbital rings — draw outward */}
            {EXPANSION_RINGS.map((r, i) => {
              const rr = RING_RADII[i];
              // Aspect ratio: slight ellipse to feel perspective
              const rx = rr;
              const ry = rr * 0.45;
              const isSelected = i === selected;
              const arc = arcPath(EX, EY, rx, ry, -110, 50);

              return (
                <g key={r.key}>
                  {/* Glow for selected */}
                  {isSelected && (
                    <path
                      d={arc}
                      fill="none"
                      stroke={r.accent}
                      strokeWidth={6}
                      opacity={0.15}
                      filter="url(#iblur3)"
                      style={{ transition: "opacity 0.4s" }}
                    />
                  )}
                  <path
                    d={arc}
                    fill="none"
                    stroke={r.accent}
                    strokeWidth={isSelected ? 2 : 0.8}
                    strokeDasharray={isSelected ? "none" : "4 6"}
                    opacity={isSelected ? 0.95 : 0.3}
                    style={{ transition: "stroke-width 0.3s, opacity 0.3s" }}
                  />

                  {/* Label at arc tip */}
                  {(() => {
                    const tipX = EX + rx * Math.cos((-110 * Math.PI) / 180);
                    const tipY = EY + ry * Math.sin((-110 * Math.PI) / 180);
                    return (
                      <text
                        x={tipX - 4}
                        y={tipY - 5}
                        textAnchor="end"
                        fill={r.accent}
                        fontSize={isSelected ? 8.5 : 7}
                        fontFamily="IBM Plex Mono, monospace"
                        letterSpacing={0.5}
                        opacity={isSelected ? 1 : 0.45}
                        style={{ transition: "opacity 0.3s, font-size 0.3s" }}
                      >
                        {r.name[lang]}
                      </text>
                    );
                  })()}

                  {/* Horizon tick at arc end */}
                  {(() => {
                    const ex2 = EX + rx * Math.cos((50 * Math.PI) / 180);
                    const ey2 = EY + ry * Math.sin((50 * Math.PI) / 180);
                    return (
                      <>
                        <circle cx={ex2} cy={ey2} r={isSelected ? 3.5 : 2} fill={r.accent} opacity={isSelected ? 0.95 : 0.35} style={{ transition: "r 0.3s, opacity 0.3s" }} />
                        {isSelected && (
                          <circle cx={ex2} cy={ey2} r={8} fill={r.accent} opacity={0.2} filter="url(#iblur3)" />
                        )}
                        <text
                          x={ex2 + 6}
                          y={ey2 + 3}
                          fill={r.accent}
                          fontSize={7}
                          fontFamily="IBM Plex Mono, monospace"
                          opacity={isSelected ? 0.9 : 0.3}
                          style={{ transition: "opacity 0.3s" }}
                        >
                          {r.horizon[lang]}
                        </text>
                      </>
                    );
                  })()}
                </g>
              );
            })}

            {/* Earth glow */}
            <circle cx={EX} cy={EY} r={EARTH_R + 18} fill="url(#earthGlow)" filter="url(#iblur6)" className="pulse" />

            {/* Earth */}
            <circle cx={EX} cy={EY} r={EARTH_R} fill="url(#earthGrad)" stroke="#34d399" strokeWidth={1.2} strokeOpacity={0.8} className="pulse" />
            {/* Earth equator line */}
            <ellipse cx={EX} cy={EY} rx={EARTH_R - 2} ry={5} fill="none" stroke="#6ee7b7" strokeWidth={0.8} strokeOpacity={0.45} />

            {/* Distance scale legend in corner */}
            <text x={W - 14} y={H - 28} textAnchor="end" fill="#475569" fontSize={7.5} fontFamily="IBM Plex Mono, monospace">
              {lang === "zh" ? "轴：往外距离递增（非线性）" : "axis: distance increasing outward (not to scale)"}
            </text>

            {/* Selected ring highlight arc — expanded, animated */}
            {!animating && (() => {
              const i = selected;
              const rr = RING_RADII[i];
              const rx = rr;
              const ry = rr * 0.45;
              const selectedRing = EXPANSION_RINGS[i];
              const arc2 = arcPath(EX, EY, rx, ry, 50, 80);
              return (
                <path
                  d={arc2}
                  fill="none"
                  stroke={selectedRing.accent}
                  strokeWidth={3}
                  opacity={0.7}
                  className="pulse"
                />
              );
            })()}
          </svg>
        </div>

        {/* Readout panel */}
        <div
          className="lg:w-64 xl:w-72 shrink-0 holo rounded-xl p-4 flex flex-col gap-3.5 transition-all duration-300"
          style={{
            borderColor: ring ? ring.accent + "35" : "#3b82f640",
            opacity: animating ? 0 : 1,
            transform: animating ? "translateY(6px)" : "translateY(0)",
          }}
        >
          {ring && (
            <>
              {/* Ring name */}
              <div>
                <p className="label-mono mb-0.5" style={{ color: ring.accent }}>
                  {lang === "zh" ? "目标" : "destination"}
                </p>
                <p className="display text-lg text-steel-100 leading-tight">
                  <T v={ring.name} />
                </p>
              </div>

              {/* Distance */}
              <div className="flex items-baseline gap-2">
                <span className="mono text-xs text-steel-500 uppercase tracking-wider w-16 shrink-0">
                  {lang === "zh" ? "距离" : "dist"}
                </span>
                <span className="mono text-sm font-semibold" style={{ color: ring.accent }}>
                  <T v={ring.dist} />
                </span>
              </div>

              {/* Light delay */}
              <div className="flex items-baseline gap-2">
                <span className="mono text-xs text-steel-500 uppercase tracking-wider w-16 shrink-0">
                  {lang === "zh" ? "光延迟" : "delay"}
                </span>
                <span className="mono text-sm font-semibold" style={{ color: ring.accent }}>
                  <T v={ring.horizon} />
                </span>
              </div>

              {/* Divider */}
              <div className="h-px" style={{ background: `linear-gradient(90deg, ${ring.accent}40, transparent)` }} />

              {/* Control mode indicator */}
              <div
                className="rounded-lg px-3 py-2.5"
                style={{ background: modeColor + "14", border: `1px solid ${modeColor}30` }}
              >
                <p className="mono text-[0.58rem] uppercase tracking-widest mb-1" style={{ color: modeColor + "99" }}>
                  {lang === "zh" ? "控制模式" : "control mode"}
                </p>
                <p
                  className="display text-base font-bold leading-tight"
                  style={{ color: modeColor, textShadow: `0 0 16px ${modeColor}60` }}
                >
                  {modeLabel}
                </p>
                <p className="text-[0.62rem] text-steel-500 leading-snug mt-1.5">
                  {mode === "remote" &&
                    (lang === "zh"
                      ? "延迟极低，人类操作员可实时指挥。"
                      : "Delay negligible — human operators command in real time.")}
                  {mode === "supervised" &&
                    (lang === "zh"
                      ? "秒级延迟，实时控制已不可能；需要局部自主决策。"
                      : "Delay is seconds — real-time control is impossible; local autonomy needed.")}
                  {mode === "autonomous" &&
                    (lang === "zh"
                      ? "延迟数分钟至数小时，人类无法介入回路；系统必须自行运营。"
                      : "Delay is minutes to hours — no human in the loop. Systems must run themselves.")}
                </p>
              </div>

              {/* Gloss */}
              <p className="text-[0.67rem] text-steel-400 leading-snug">
                <T v={ring.gloss} />
              </p>
            </>
          )}
        </div>
      </div>

      {/* Autonomy gradient bar */}
      <div className="mb-4">
        <p className="label-mono mb-2" style={{ color: "#67e8f9" }}>
          {lang === "zh" ? "控制模式随距离演变" : "control regime by distance"}
        </p>
        <div className="flex h-2.5 rounded-full overflow-hidden">
          {EXPANSION_RINGS.map((r, i) => {
            const mc = MODE_COLORS[controlMode(i)];
            return (
              <div
                key={r.key}
                className="flex-1 cursor-pointer transition-opacity"
                style={{
                  background: mc,
                  opacity: i === selected ? 1 : 0.35,
                }}
                onClick={() => selectRing(i)}
              />
            );
          })}
        </div>
        <div className="flex justify-between mt-1.5 text-[0.56rem] mono text-steel-600 uppercase tracking-wider">
          <span style={{ color: MODE_COLORS.remote }}>{lang === "zh" ? "远程控制" : "remote"}</span>
          <span style={{ color: MODE_COLORS.supervised }}>{lang === "zh" ? "有监督" : "supervised"}</span>
          <span style={{ color: MODE_COLORS.autonomous }}>{lang === "zh" ? "完全自主" : "autonomous"}</span>
        </div>
      </div>

      {/* Divider */}
      <div className="rule-orbit h-px mb-4" />

      {/* Closing bilingual one-liner */}
      <p className="text-[0.72rem] leading-relaxed text-steel-500 max-w-2xl italic">
        <T
          v={{
            en: "To run a world across light-hours is to run it with no human in the loop — autonomy is not a choice, it is the physics.",
            zh: "跨越光时来运营一个世界，意味着回路中没有人类——自主不是一种选择，而是物理定律。",
          }}
        />
      </p>
    </div>
  );
}
