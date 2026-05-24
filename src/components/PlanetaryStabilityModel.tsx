"use client";

import { useState, useEffect, useRef } from "react";
import { T, useLang } from "./lang";
import { STABILITY_TERMS, REGIMES } from "./content";

// ── Radar geometry ──────────────────────────────────────────────
const N = 8;                    // axes
const CX = 250;                 // center x (in viewBox units)
const CY = 250;                 // center y
const R_MAX = 190;              // radius at 100
const LEVELS = [25, 50, 75, 100];

function toRad(deg: number) { return (deg * Math.PI) / 180; }

/** Angle for axis i, measured from -90° (top), clockwise. */
function axisAngle(i: number): number {
  return -90 + i * (360 / N);
}

/** Cartesian point for a given axis index and value (0..100). */
function axisPoint(i: number, value: number): [number, number] {
  const a = toRad(axisAngle(i));
  const r = (value / 100) * R_MAX;
  return [CX + r * Math.cos(a), CY + r * Math.sin(a)];
}

/** Polygon points for all axes at given values. */
function polyPoints(values: number[]): string {
  return values
    .map((v, i) => axisPoint(i, v).join(","))
    .join(" ");
}

/** Octagon at a given fraction of max radius. */
function octagonPoints(frac: number): string {
  const pts: string[] = [];
  for (let i = 0; i < N; i++) {
    const [x, y] = axisPoint(i, frac * 100);
    pts.push(`${x},${y}`);
  }
  return pts.join(" ");
}

// ── Label placement ─────────────────────────────────────────────
function labelAnchor(i: number): "start" | "middle" | "end" {
  const a = axisAngle(i);
  const normalized = ((a % 360) + 360) % 360;
  if (normalized > 20 && normalized < 160) return "start";
  if (normalized > 200 && normalized < 340) return "end";
  return "middle";
}

function labelOffset(i: number): [number, number] {
  const a = toRad(axisAngle(i));
  const pad = 24;
  return [Math.cos(a) * pad, Math.sin(a) * pad];
}

// ── Component ───────────────────────────────────────────────────
export default function PlanetaryStabilityModel() {
  const { lang } = useLang();
  const [active, setActive] = useState<Record<string, boolean>>({
    fragmented: true,
    industrial: true,
    global: true,
    coordinated: true,
  });
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Animate on mount / intersection
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setMounted(true); },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  function toggleRegime(key: string) {
    setActive((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  return (
    <div className="holo rounded-2xl p-5 md:p-7 rise-in" ref={containerRef}>
      {/* ── Header ── */}
      <div className="mb-1 label-mono">meta-model · 元模型</div>
      <h2 className="display text-2xl text-steel-50 mb-4">
        <T v={{ en: "Eight terms of planetary stability", zh: "行星稳定性的八个项" }} />
      </h2>

      {/* ── Formula readout ── */}
      <div className="mb-6 flex flex-wrap items-center gap-1.5">
        <span className="mono text-[0.7rem] text-steel-500 tracking-wider">
          {lang === "en" ? "Planetary Stability" : "行星稳定性"}
          {" "}={" "}
        </span>
        {STABILITY_TERMS.map((t, i) => (
          <span key={t.sym} className="flex items-center gap-1">
            <span
              className="inline-flex items-center justify-center rounded mono text-[0.68rem] font-bold px-2 py-0.5"
              style={{
                background: "rgba(59,130,246,0.12)",
                border: "1px solid rgba(59,130,246,0.28)",
                color: "#93c5fd",
                letterSpacing: "0.06em",
              }}
            >
              {t.sym}
            </span>
            {i < STABILITY_TERMS.length - 1 && (
              <span className="mono text-[0.7rem] text-steel-500">+</span>
            )}
          </span>
        ))}
      </div>

      <div className="h-px rule-orbit mb-6" />

      {/* ── Main layout: radar + term list ── */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">

        {/* ── Radar SVG ── */}
        <div className="w-full lg:w-[500px] shrink-0">
          {/* Legend / toggle chips */}
          <div className="mb-4 flex flex-wrap gap-2">
            {REGIMES.map((regime) => (
              <button
                key={regime.key}
                onClick={() => toggleRegime(regime.key)}
                className="flex items-center gap-2 rounded-full border px-3.5 py-1.5 mono text-[0.62rem] uppercase tracking-wider transition"
                style={{
                  borderColor: active[regime.key]
                    ? `${regime.color}80`
                    : "rgba(96,165,250,0.18)",
                  color: active[regime.key] ? regime.color : "#586781",
                  background: active[regime.key]
                    ? `${regime.color}14`
                    : "transparent",
                }}
                aria-pressed={active[regime.key]}
              >
                <span
                  className="inline-block h-2 w-2 rounded-full shrink-0"
                  style={{
                    background: active[regime.key] ? regime.color : "#586781",
                    boxShadow: active[regime.key] ? `0 0 6px ${regime.color}` : "none",
                    transition: "background 0.2s, box-shadow 0.2s",
                  }}
                />
                <T v={regime.label} />
              </button>
            ))}
          </div>

          {/* Radar SVG — square 500×500 viewBox */}
          <div className="w-full rounded-xl overflow-hidden" style={{ background: "rgba(3,6,15,0.55)" }}>
            <svg
              viewBox="0 0 500 500"
              className="w-full"
              aria-label={lang === "en" ? "Planetary stability radar chart" : "行星稳定性雷达图"}
            >
              {/* ── Sweep animation — decorative ── */}
              <defs>
                <radialGradient id="sweepGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                </radialGradient>
                <clipPath id="radarClip">
                  <circle cx={CX} cy={CY} r={R_MAX + 2} />
                </clipPath>
              </defs>

              {/* Radar sweep line */}
              <g clipPath="url(#radarClip)" style={{ transformOrigin: `${CX}px ${CY}px` }} className="sweep">
                <path
                  d={`M ${CX} ${CY} L ${CX + R_MAX * 1.05} ${CY}`}
                  stroke="#3b82f6"
                  strokeOpacity={0.28}
                  strokeWidth={1.5}
                />
                <path
                  d={`M ${CX} ${CY} L ${CX + R_MAX} ${CY}`}
                  stroke="url(#sweepGrad)"
                  strokeWidth={R_MAX * 2}
                  strokeOpacity={0.07}
                  style={{ transform: "rotate(-15deg)", transformOrigin: `${CX}px ${CY}px` }}
                />
              </g>

              {/* ── Concentric octagon gridlines ── */}
              {LEVELS.map((lvl) => (
                <polygon
                  key={lvl}
                  points={octagonPoints(lvl / 100)}
                  fill="none"
                  stroke={lvl === 100 ? "#3b82f6" : "#1e3a5f"}
                  strokeOpacity={lvl === 100 ? 0.45 : 0.3}
                  strokeWidth={lvl === 100 ? 1.2 : 0.8}
                  strokeDasharray={lvl < 100 ? "3 5" : undefined}
                />
              ))}

              {/* ── Grid level labels ── */}
              {LEVELS.map((lvl) => (
                <text
                  key={`lbl-${lvl}`}
                  x={CX + 4}
                  y={CY - (lvl / 100) * R_MAX - 4}
                  fill="#586781"
                  fontSize={8}
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {lvl}
                </text>
              ))}

              {/* ── Radial axis spokes ── */}
              {STABILITY_TERMS.map((term, i) => {
                const [ex, ey] = axisPoint(i, 100);
                return (
                  <line
                    key={`spoke-${i}`}
                    x1={CX}
                    y1={CY}
                    x2={ex}
                    y2={ey}
                    stroke="#1e3a5f"
                    strokeWidth={0.8}
                    strokeOpacity={0.6}
                  />
                );
              })}

              {/* ── Regime polygons ── */}
              {REGIMES.map((regime) => {
                const vals = STABILITY_TERMS.map(
                  (t) => t[regime.key as keyof typeof t] as number
                );
                const pts = polyPoints(vals);
                const isOn = active[regime.key];
                return (
                  <g
                    key={regime.key}
                    style={{
                      opacity: isOn ? 1 : 0,
                      transition: "opacity 0.38s ease",
                    }}
                  >
                    <polygon
                      points={pts}
                      fill={regime.color}
                      fillOpacity={0.11}
                      stroke={regime.color}
                      strokeOpacity={0.7}
                      strokeWidth={1.5}
                      strokeLinejoin="round"
                      style={{
                        transform: mounted && isOn ? "scale(1)" : "scale(0.05)",
                        transformOrigin: `${CX}px ${CY}px`,
                        transition: "transform 0.75s cubic-bezier(0.4,0,0.2,1)",
                        transformBox: "view-box",
                      }}
                    />
                    {/* Vertex dots */}
                    {STABILITY_TERMS.map((term, i) => {
                      const [vx, vy] = axisPoint(i, vals[i]);
                      return (
                        <circle
                          key={`dot-${regime.key}-${i}`}
                          cx={vx}
                          cy={vy}
                          r={3.2}
                          fill={regime.color}
                          fillOpacity={0.85}
                          stroke="rgba(3,6,15,0.6)"
                          strokeWidth={1}
                          style={{
                            opacity: mounted && isOn ? 1 : 0,
                            transition: "opacity 0.5s ease 0.4s",
                          }}
                        />
                      );
                    })}
                  </g>
                );
              })}

              {/* ── Axis labels ── */}
              {STABILITY_TERMS.map((term, i) => {
                const [lx, ly] = axisPoint(i, 100);
                const [ox, oy] = labelOffset(i);
                const anchor = labelAnchor(i);
                const name = term.name[lang];
                return (
                  <g key={`axis-label-${i}`}>
                    {/* Sym token */}
                    <text
                      x={lx + ox}
                      y={ly + oy - 7}
                      textAnchor={anchor}
                      fill="#fbbf24"
                      fontSize={12}
                      fontFamily="IBM Plex Mono, monospace"
                      fontWeight={700}
                    >
                      {term.sym}
                    </text>
                    {/* Name (break to 2 lines if too long) */}
                    {name.length > 14 ? (
                      <>
                        <text
                          x={lx + ox}
                          y={ly + oy + 7}
                          textAnchor={anchor}
                          fill="#93c5fd"
                          fontSize={8}
                          fontFamily="IBM Plex Mono, monospace"
                        >
                          {name.slice(0, Math.ceil(name.length / 2))}
                        </text>
                        <text
                          x={lx + ox}
                          y={ly + oy + 18}
                          textAnchor={anchor}
                          fill="#93c5fd"
                          fontSize={8}
                          fontFamily="IBM Plex Mono, monospace"
                        >
                          {name.slice(Math.ceil(name.length / 2))}
                        </text>
                      </>
                    ) : (
                      <text
                        x={lx + ox}
                        y={ly + oy + 7}
                        textAnchor={anchor}
                        fill="#93c5fd"
                        fontSize={8.5}
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        {name}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Center dot */}
              <circle cx={CX} cy={CY} r={4} fill="#22d3ee" fillOpacity={0.7} />
              <circle cx={CX} cy={CY} r={1.8} fill="#22d3ee" />
            </svg>
          </div>
        </div>

        {/* ── Term list ── */}
        <div className="flex-1 min-w-0">
          <div className="label-mono mb-3">
            {lang === "en" ? "Term glossary" : "术语词汇"}
          </div>
          <div className="space-y-2.5">
            {STABILITY_TERMS.map((term) => (
              <div
                key={term.sym}
                className="holo rounded-lg px-4 py-3 flex items-start gap-3"
              >
                {/* Sym badge */}
                <div
                  className="shrink-0 w-7 h-7 rounded flex items-center justify-center mono text-sm font-bold"
                  style={{
                    background: "rgba(59,130,246,0.15)",
                    border: "1px solid rgba(59,130,246,0.32)",
                    color: "#fbbf24",
                  }}
                >
                  {term.sym}
                </div>
                <div className="min-w-0">
                  <div className="display text-sm text-steel-100 leading-tight">
                    <T v={term.name} />
                  </div>
                  <div className="mt-1 text-[0.68rem] leading-relaxed text-steel-500">
                    <T v={term.gloss} />
                  </div>
                  {/* Mini regime value strip */}
                  <div className="mt-2 flex gap-2 flex-wrap">
                    {REGIMES.map((regime) => {
                      const val = term[regime.key as keyof typeof term] as number;
                      return (
                        <div key={regime.key} className="flex items-center gap-1">
                          <span
                            className="inline-block h-1.5 rounded-full"
                            style={{
                              width: `${val * 0.42}px`,
                              background: regime.color,
                              opacity: active[regime.key] ? 0.85 : 0.22,
                              transition: "opacity 0.3s",
                            }}
                          />
                          <span
                            className="mono text-[0.58rem]"
                            style={{
                              color: active[regime.key] ? regime.color : "#586781",
                              transition: "color 0.3s",
                            }}
                          >
                            {val}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
