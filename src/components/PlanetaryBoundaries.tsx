"use client";

import { useState, useCallback } from "react";
import { T, useLang } from "./lang";
import { BOUNDARIES } from "./content";
import type { Boundary } from "./content";

/* ─── geometry helpers ──────────────────────────────── */
const CX = 280;
const CY = 280;
const INNER_R = 64;   // safe-space core radius
const SAFE_R  = 132;  // dashed safe-boundary ring
const MAX_R   = 230;  // maximum wedge extent (full danger)

const N = BOUNDARIES.length; // 9
const FULL_DEG = 360;
const GAP_DEG  = 3;          // gap between wedges
const WEDGE_DEG = FULL_DEG / N - GAP_DEG;

function degToRad(d: number) {
  return (d * Math.PI) / 180;
}

/** Returns an SVG annular-sector path string.
 *  startAngle / endAngle in degrees, 0 = top, clockwise. */
function annularSector(
  cx: number, cy: number,
  r0: number, r1: number,
  startDeg: number, endDeg: number,
): string {
  const s0 = degToRad(startDeg - 90);
  const s1 = degToRad(endDeg   - 90);
  const x0 = cx + r0 * Math.cos(s0);
  const y0 = cy + r0 * Math.sin(s0);
  const x1 = cx + r1 * Math.cos(s0);
  const y1 = cy + r1 * Math.sin(s0);
  const x2 = cx + r1 * Math.cos(s1);
  const y2 = cy + r1 * Math.sin(s1);
  const x3 = cx + r0 * Math.cos(s1);
  const y3 = cy + r0 * Math.sin(s1);
  const large = endDeg - startDeg > 180 ? 1 : 0;
  return [
    `M ${x0} ${y0}`,
    `L ${x1} ${y1}`,
    `A ${r1} ${r1} 0 ${large} 1 ${x2} ${y2}`,
    `L ${x3} ${y3}`,
    `A ${r0} ${r0} 0 ${large} 0 ${x0} ${y0}`,
    "Z",
  ].join(" ");
}

/** Mid-angle label position along the outer edge of the wedge. */
function labelPos(index: number, r: number): { x: number; y: number; midDeg: number } {
  const startDeg = index * (WEDGE_DEG + GAP_DEG);
  const midDeg   = startDeg + WEDGE_DEG / 2;
  const rad = degToRad(midDeg - 90);
  return { x: CX + r * Math.cos(rad), y: CY + r * Math.sin(rad), midDeg };
}

/* ─── safe boundary dashed ring path ───────────────── */
function dashedRingPath(r: number): string {
  // full circle via two arcs
  return `M ${CX} ${CY - r} A ${r} ${r} 0 1 1 ${CX - 0.01} ${CY - r} Z`;
}

/* ─── status palette ─────────────────────────────────── */
type Status = "safe" | "rising" | "danger";
const FILL: Record<Status, string>   = { safe: "#34d399", rising: "#fbbf24", danger: "#ef4444" };
const GLOW: Record<Status, string>   = { safe: "none",  rising: "none",     danger: "url(#glow-danger)" };
const ALPHA_DIM  = "44";
const ALPHA_MED  = "99";

/* ─── component ──────────────────────────────────────── */
export default function PlanetaryBoundaries() {
  const { lang } = useLang();
  const [selected, setSelected] = useState<number | null>(null);
  const [hovered, setHovered]   = useState<number | null>(null);

  const active = hovered !== null ? hovered : selected;
  const activeBoundary: Boundary | null = active !== null ? BOUNDARIES[active] : null;

  const handleClick = useCallback((i: number) => {
    setSelected(prev => prev === i ? null : i);
  }, []);

  const statusLabel: Record<Status, { en: string; zh: string }> = {
    safe:   { en: "Safe",   zh: "安全" },
    rising: { en: "Rising", zh: "攀升" },
    danger: { en: "Danger", zh: "危险" },
  };

  return (
    <div className="holo rounded-2xl p-5 md:p-7">
      {/* Header */}
      <div className="mb-6">
        <p className="label-mono mb-1 verdant-text">
          {lang === "zh"
            ? "行星边界 · planetary boundaries"
            : "planetary boundaries · 行星边界"}
        </p>
        <h2 className="display text-2xl md:text-3xl text-steel-100">
          <T v={{ en: "Nine dials of a safe planet", zh: "一颗安全行星的九个旋钮" }} />
        </h2>
      </div>

      {/* Main layout: wheel + panel */}
      <div className="flex flex-col lg:flex-row gap-6 items-start">

        {/* ── SVG WHEEL ── */}
        <div className="w-full lg:w-auto flex-shrink-0 flex justify-center">
          <svg
            viewBox="0 0 560 560"
            className="w-full max-w-[420px] lg:max-w-[360px] xl:max-w-[420px]"
            style={{ overflow: "visible" }}
          >
            <defs>
              {/* Danger glow filter */}
              <filter id="glow-danger" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feFlood floodColor="#ef4444" floodOpacity="0.55" result="color" />
                <feComposite in="color" in2="blur" operator="in" result="glow" />
                <feMerge>
                  <feMergeNode in="glow" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              {/* Core radial gradient */}
              <radialGradient id="core-grad" cx="50%" cy="50%" r="50%">
                <stop offset="0%"   stopColor="#1a3a5a" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#05111f" stopOpacity="0.7" />
              </radialGradient>
              {/* Danger ring pulse */}
              <radialGradient id="danger-ring" cx="50%" cy="50%" r="50%">
                <stop offset="70%" stopColor="#ef4444" stopOpacity="0" />
                <stop offset="100%" stopColor="#ef4444" stopOpacity="0.18" />
              </radialGradient>
            </defs>

            {/* Background danger halo for alarming state */}
            <circle cx={CX} cy={CY} r={MAX_R + 18} fill="url(#danger-ring)" />

            {/* Wedges */}
            {BOUNDARIES.map((b, i) => {
              const startDeg = i * (WEDGE_DEG + GAP_DEG);
              const endDeg   = startDeg + WEDGE_DEG;
              const outerR   = SAFE_R + (MAX_R - SAFE_R) * (b.pressure / 100);
              const isActive = active === i;
              const isDim    = active !== null && !isActive;
              const fill     = FILL[b.status];

              return (
                <g
                  key={b.key}
                  style={{ cursor: "pointer" }}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  onClick={() => handleClick(i)}
                >
                  {/* Wedge fill */}
                  <path
                    d={annularSector(CX, CY, INNER_R, outerR, startDeg, endDeg)}
                    fill={fill}
                    fillOpacity={isDim ? 0.18 : isActive ? 0.9 : 0.55}
                    filter={b.status === "danger" && !isDim ? GLOW[b.status] : undefined}
                    style={{ transition: "fill-opacity 0.25s" }}
                  />
                  {/* Active outline ring */}
                  {isActive && (
                    <path
                      d={annularSector(CX, CY, INNER_R - 2, outerR + 4, startDeg - 1, endDeg + 1)}
                      fill="none"
                      stroke={fill}
                      strokeWidth="1.5"
                      strokeOpacity="0.7"
                    />
                  )}
                </g>
              );
            })}

            {/* Safe-boundary dashed ring */}
            <circle
              cx={CX} cy={CY} r={SAFE_R}
              fill="none"
              stroke="#94a3b8"
              strokeWidth="1.2"
              strokeDasharray="5 4"
              strokeOpacity="0.5"
            />

            {/* Inner core circle */}
            <circle cx={CX} cy={CY} r={INNER_R} fill="url(#core-grad)" />

            {/* Center label */}
            <text x={CX} y={CY - 10} textAnchor="middle" fill="#e2e8f0" fontSize="11" fontFamily="monospace" letterSpacing="0.06em">
              {lang === "zh" ? "安全运营" : "Safe operating"}
            </text>
            <text x={CX} y={CY + 7} textAnchor="middle" fill="#e2e8f0" fontSize="11" fontFamily="monospace" letterSpacing="0.06em">
              {lang === "zh" ? "空间" : "space"}
            </text>

            {/* Outer edge labels for each wedge */}
            {BOUNDARIES.map((b, i) => {
              const LABEL_R = MAX_R + 22;
              const { x, y, midDeg } = labelPos(i, LABEL_R);
              // Rotate text to point outward from center
              const rotate = midDeg > 180 ? midDeg - 90 : midDeg - 90;
              const isActive = active === i;
              const isDim = active !== null && !isActive;
              const fill = FILL[b.status];
              const nameStr = lang === "zh" ? b.name.zh : b.name.en;
              // Shorten if too long for label
              const shortName = nameStr.length > 18
                ? nameStr.slice(0, 16) + "…"
                : nameStr;

              return (
                <text
                  key={b.key}
                  x={x}
                  y={y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={isDim ? "#334455" : isActive ? fill : fill + "cc"}
                  fontSize="8.5"
                  fontFamily="monospace"
                  letterSpacing="0.04em"
                  transform={`rotate(${rotate}, ${x}, ${y})`}
                  style={{ cursor: "pointer", transition: "fill 0.2s" }}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  onClick={() => handleClick(i)}
                >
                  {shortName}
                </text>
              );
            })}

            {/* Safe boundary label */}
            <text
              x={CX + SAFE_R + 6}
              y={CY - 5}
              fill="#94a3b8"
              fontSize="7"
              fontFamily="monospace"
              opacity="0.65"
            >
              {lang === "zh" ? "安全边界" : "safe limit"}
            </text>
          </svg>
        </div>

        {/* ── RIGHT PANEL ── */}
        <div className="flex-1 flex flex-col gap-4 min-w-0">

          {/* Detail readout */}
          <div
            className="rounded-xl border p-4 min-h-[160px] flex flex-col justify-between transition-all duration-300"
            style={{
              borderColor: activeBoundary
                ? FILL[activeBoundary.status] + "50"
                : "#1e3a55",
              background: activeBoundary
                ? FILL[activeBoundary.status] + "0d"
                : "#060e1a",
            }}
          >
            {activeBoundary ? (
              <>
                <div>
                  {/* Status badge + name */}
                  <div className="flex items-center gap-2 mb-3">
                    <span
                      className="mono text-[0.55rem] uppercase tracking-widest px-2 py-0.5 rounded-sm"
                      style={{
                        background: FILL[activeBoundary.status] + "22",
                        color: FILL[activeBoundary.status],
                        border: `1px solid ${FILL[activeBoundary.status]}55`,
                      }}
                    >
                      {statusLabel[activeBoundary.status][lang]}
                    </span>
                    {activeBoundary.status === "danger" && (
                      <span
                        className="mono text-[0.55rem] uppercase tracking-widest px-2 py-0.5 rounded-sm pulse"
                        style={{ background: "#ef444420", color: "#f87171", border: "1px solid #ef444450" }}
                      >
                        {lang === "zh" ? "越界" : "EXCEEDED"}
                      </span>
                    )}
                  </div>
                  <h3
                    className="display text-lg font-semibold mb-2"
                    style={{ color: FILL[activeBoundary.status] }}
                  >
                    <T v={activeBoundary.name} />
                  </h3>
                  <p className="text-[0.72rem] leading-relaxed text-steel-300">
                    <T v={activeBoundary.gloss} />
                  </p>
                </div>
                <div className="mt-4">
                  {/* Pressure bar */}
                  <div className="flex items-center gap-2 mb-1">
                    <span className="mono text-[0.58rem] text-steel-500 uppercase tracking-wider">
                      {lang === "zh" ? "压力" : "pressure"}
                    </span>
                    <span
                      className="mono text-[0.7rem] font-semibold"
                      style={{ color: FILL[activeBoundary.status] }}
                    >
                      {activeBoundary.pressure}
                      <span className="text-[0.55rem] text-steel-500"> / 100</span>
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-space-800 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${activeBoundary.pressure}%`,
                        background: FILL[activeBoundary.status],
                        boxShadow: activeBoundary.status === "danger"
                          ? `0 0 8px ${FILL[activeBoundary.status]}99`
                          : "none",
                      }}
                    />
                  </div>
                </div>
              </>
            ) : (
              <div className="flex flex-col gap-2 items-center justify-center h-full text-center py-4">
                <div className="w-8 h-8 rounded-full border border-steel-700 flex items-center justify-center mb-1">
                  <div className="w-2 h-2 rounded-full bg-steel-600" />
                </div>
                <p className="mono text-[0.65rem] text-steel-600 uppercase tracking-wider">
                  {lang === "zh"
                    ? "点击或悬停一个楔形以查看详情"
                    : "Hover or click a wedge for details"}
                </p>
              </div>
            )}
          </div>

          {/* Legend */}
          <div className="rounded-xl border border-space-700/50 p-3 bg-space-900/40">
            <p className="mono text-[0.58rem] uppercase tracking-widest text-steel-600 mb-2">
              {lang === "zh" ? "状态" : "status"}
            </p>
            <div className="flex flex-col gap-1.5">
              {(["safe", "rising", "danger"] as Status[]).map(s => (
                <div key={s} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-sm shrink-0"
                    style={{
                      background: FILL[s],
                      boxShadow: s === "danger" ? `0 0 6px ${FILL[s]}88` : "none",
                    }}
                  />
                  <span className="mono text-[0.62rem] text-steel-400">
                    <T v={statusLabel[s]} />
                  </span>
                  <span className="text-[0.6rem] text-steel-600 leading-snug">
                    {s === "safe" && <T v={{ en: "within safe zone", zh: "处于安全区" }} />}
                    {s === "rising" && <T v={{ en: "approaching boundary", zh: "接近边界" }} />}
                    {s === "danger" && <T v={{ en: "boundary exceeded", zh: "边界已越" }} />}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Boundary index pills */}
          <div className="flex flex-wrap gap-1.5">
            {BOUNDARIES.map((b, i) => (
              <button
                key={b.key}
                onClick={() => handleClick(i)}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className="rounded-full px-2.5 py-1 mono text-[0.55rem] uppercase tracking-wider transition-all duration-200"
                style={{
                  border: `1px solid ${active === i ? FILL[b.status] : FILL[b.status] + "40"}`,
                  color: active === i ? FILL[b.status] : FILL[b.status] + "99",
                  background: active === i ? FILL[b.status] + "15" : "transparent",
                  boxShadow: active === i && b.status === "danger" ? `0 0 8px ${FILL[b.status]}55` : "none",
                }}
              >
                <T v={b.name} />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="rule-orbit my-5" />

      {/* Caption */}
      <p className="text-[0.72rem] leading-relaxed text-steel-500 max-w-2xl">
        <T v={{
          en: "Scientists have mapped nine planetary boundaries that define a safe operating space for humanity. We have already pushed four — climate change, biosphere integrity, nitrogen cycles and novel entities — deep into the danger zone. Stratospheric ozone is the one dial that has been turned back, proof that a boundary can be steered with coordinated will.",
          zh: "科学家划定了九条行星边界，框定着人类的安全运营空间。我们已将其中四条——气候变化、生物圈完整性、氮循环与新型物质——深深推入危险区。平流层臭氧是唯一被拨回的旋钮，它证明了：只要拥有协调一致的意志，一条行星边界是可以被掌舵拉回的。",
        }} />
      </p>
    </div>
  );
}
