"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { T, useLang } from "./lang";
import { PORTS, LANES, LOGISTICS_STATS } from "./content";

/* ── helpers ─────────────────────────────────────────────── */
const W = 1000;
const H = 500;

function px(x: number) { return x * W; }
function py(y: number) { return y * H; }

/** Quadratic bezier bow control point, perpendicular to chord */
function bowCtrl(
  x1: number, y1: number,
  x2: number, y2: number,
  bow: number,
): [number, number] {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.sqrt(dx * dx + dy * dy) || 1;
  // perpendicular unit vector
  const nx = -dy / len;
  const ny = dx / len;
  return [mx + nx * bow, my + ny * bow];
}

function quadPath(x1: number, y1: number, x2: number, y2: number, bow: number): string {
  const [cx, cy] = bowCtrl(x1, y1, x2, y2, bow);
  return `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;
}

/** Linear interpolation along quadratic bezier */
function quadPoint(
  t: number,
  x1: number, y1: number,
  cx: number, cy: number,
  x2: number, y2: number,
): [number, number] {
  const mt = 1 - t;
  return [
    mt * mt * x1 + 2 * mt * t * cx + t * t * x2,
    mt * mt * y1 + 2 * mt * t * cy + t * t * y2,
  ];
}

/* ── Continents data (low-fidelity silhouette paths, viewBox 0 0 1000 500) ── */
const CONTINENTS = [
  // North America
  {
    d: "M155,60 C170,58 210,62 240,72 L260,88 C275,105 285,130 278,158 L268,185 C258,210 248,230 235,250 L220,270 C205,290 190,305 178,320 L165,300 C148,278 135,250 128,225 L120,195 C112,165 110,138 118,112 Z",
    opacity: 0.13,
  },
  // South America
  {
    d: "M245,320 C258,310 278,308 295,318 L310,335 C322,358 328,390 320,418 L308,445 C294,468 275,480 255,478 L238,460 C225,440 218,415 220,390 L228,360 Z",
    opacity: 0.12,
  },
  // Europe
  {
    d: "M468,75 C480,70 510,72 525,82 L535,100 C540,118 530,138 515,150 L498,158 C482,163 468,160 458,148 L452,130 C448,112 452,92 468,75 Z",
    opacity: 0.13,
  },
  // Africa
  {
    d: "M478,175 C495,165 522,165 540,178 L555,200 C568,225 572,260 565,292 L552,320 C535,348 510,365 485,363 L465,348 C448,328 440,300 442,272 L448,240 C452,210 460,190 478,175 Z",
    opacity: 0.12,
  },
  // Middle East / Arabian peninsula
  {
    d: "M545,168 C560,162 582,165 595,178 L608,200 C614,218 610,238 598,248 L582,255 C566,258 550,250 542,235 L535,215 C530,198 533,180 545,168 Z",
    opacity: 0.10,
  },
  // Asia (large)
  {
    d: "M588,55 C620,48 680,52 730,65 L775,85 C808,105 828,138 820,168 L808,195 C792,222 762,238 730,242 L695,240 C660,238 625,225 600,205 L578,182 C558,158 555,128 565,100 Z",
    opacity: 0.14,
  },
  // Southeast Asia / Indonesia
  {
    d: "M720,295 C738,285 762,288 778,302 L792,322 C800,342 794,365 778,375 L758,380 C740,382 722,372 712,355 L705,335 C700,315 705,305 720,295 Z",
    opacity: 0.10,
  },
  // Australia
  {
    d: "M840,348 C862,338 895,340 915,355 L928,378 C936,402 928,430 910,445 L885,455 C860,460 835,448 822,428 L815,405 C810,382 820,360 840,348 Z",
    opacity: 0.12,
  },
];

/* ── Choke points ─────────────────────────────────────────── */
const CHOKE_POINTS = [
  { x: 608, y: 238, label: { en: "Suez · 12%", zh: "苏伊士 · 12%" } },
  { x: 748, y: 298, label: { en: "Malacca · 30%", zh: "马六甲 · 30%" } },
];

/* ── Cargo pulse config ───────────────────────────────────── */
const PULSE_LANES = [0, 2, 6, 8, 12];

interface PulseState {
  laneIdx: number;
  t: number;
  speed: number;
  color: string;
}

/* ── Main component ───────────────────────────────────────── */
export default function LogisticsNetwork() {
  const { lang } = useLang();
  const [pulses, setPulses] = useState<PulseState[]>(() =>
    PULSE_LANES.map((laneIdx, i) => ({
      laneIdx,
      t: i / PULSE_LANES.length,
      speed: 0.0012 + Math.random() * 0.0008,
      color: ["#22d3ee", "#fbbf24", "#34d399", "#60a5fa", "#22d3ee"][i % 5],
    }))
  );

  const rafRef = useRef<number | null>(null);

  const animate = useCallback(() => {
    setPulses(prev =>
      prev.map(p => ({ ...p, t: (p.t + p.speed) % 1 }))
    );
    rafRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    rafRef.current = requestAnimationFrame(animate);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [animate]);

  /* Build lane path data once */
  const lanePaths = LANES.map(([ai, bi]) => {
    const a = PORTS[ai];
    const b = PORTS[bi];
    const x1 = px(a.x); const y1 = py(a.y);
    const x2 = px(b.x); const y2 = py(b.y);
    const dx = x2 - x1; const dy = y2 - y1;
    const len = Math.sqrt(dx * dx + dy * dy);
    const bow = len * 0.18;
    const [cx, cy] = bowCtrl(x1, y1, x2, y2, bow);
    return { x1, y1, x2, y2, cx, cy, bow, d: quadPath(x1, y1, x2, y2, bow) };
  });

  return (
    <div className="holo rounded-2xl p-5 md:p-7">
      {/* Header */}
      <div className="mb-4 flex flex-col gap-1">
        <span className="label-mono">
          {lang === "en" ? "global logistics · 全球物流" : "全球物流 · global logistics"}
        </span>
        <h2 className="display text-xl md:text-2xl">
          <T v={{ en: "The circulatory system of trade", zh: "贸易的循环系统" }} />
        </h2>
        <p className="mono text-[0.7rem] text-steel-500 leading-relaxed max-w-2xl">
          <T v={{
            en: "~90% of world trade moves by sea, funnelled through a handful of chokepoints so narrow that one blocked vessel can cost the global economy billions per day.",
            zh: "约九成世界贸易经由海洋，汇入区区几道咽喉要道——窄到一艘搁浅的船便能令全球经济每日损失数十亿。",
          }} />
        </p>
      </div>

      {/* Map SVG */}
      <div className="relative w-full rounded-xl overflow-hidden border border-orbit-500/20 mb-6">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width="100%"
          style={{ height: "auto", display: "block" }}
          xmlns="http://www.w3.org/2000/svg"
          aria-label={lang === "en" ? "Global shipping network map" : "全球航运网络地图"}
        >
          {/* Defs */}
          <defs>
            {/* Ocean gradient */}
            <radialGradient id="ocean-grad" cx="50%" cy="50%" r="70%">
              <stop offset="0%" stopColor="#060f1e" />
              <stop offset="100%" stopColor="#020810" />
            </radialGradient>

            {/* Glow filter for ports */}
            <filter id="glow-sm" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <filter id="glow-lg" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="7" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <filter id="glow-text" x="-20%" y="-40%" width="140%" height="180%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>

            {/* Flow animation (stroke-dasharray + dashoffset) */}
            <style>{`
              @keyframes dashFlow {
                to { stroke-dashoffset: -40; }
              }
              .lane-flow {
                animation: dashFlow 2.8s linear infinite;
              }
              @keyframes portPulse {
                0%, 100% { r: 0; opacity: 0.5; }
                80% { r: 22; opacity: 0; }
              }
              .port-pulse {
                animation: portPulse 2.4s ease-out infinite;
              }
              @keyframes chopPulse {
                0%, 100% { r: 4; opacity: 0.9; }
                50% { r: 6; opacity: 0.6; }
              }
              .choke-blink {
                animation: chopPulse 1.8s ease-in-out infinite;
              }
            `}</style>
          </defs>

          {/* Ocean background */}
          <rect width={W} height={H} fill="url(#ocean-grad)" />

          {/* Subtle graticule */}
          {[0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9].map(frac => (
            <line
              key={`v${frac}`}
              x1={px(frac)} y1={0} x2={px(frac)} y2={H}
              stroke="#1a2d47" strokeWidth="0.4"
            />
          ))}
          {[0.2, 0.4, 0.6, 0.8].map(frac => (
            <line
              key={`h${frac}`}
              x1={0} y1={py(frac)} x2={W} y2={py(frac)}
              stroke="#1a2d47" strokeWidth="0.4"
            />
          ))}
          {/* Equator */}
          <line x1={0} y1={py(0.5)} x2={W} y2={py(0.5)} stroke="#1e3854" strokeWidth="0.8" strokeDasharray="4 6" />

          {/* Continent silhouettes */}
          {CONTINENTS.map((c, i) => (
            <path
              key={i}
              d={c.d}
              fill="#2563a8"
              opacity={c.opacity}
            />
          ))}

          {/* Shipping lane glow (wide, very low opacity) */}
          {lanePaths.map((lp, i) => (
            <path
              key={`glow${i}`}
              d={lp.d}
              fill="none"
              stroke="#3b82f6"
              strokeWidth="6"
              strokeOpacity="0.04"
              strokeLinecap="round"
            />
          ))}

          {/* Shipping lanes — flow animation */}
          {lanePaths.map((lp, i) => {
            const ai = LANES[i][0];
            const bi = LANES[i][1];
            const ca = PORTS[ai].accent;
            const cb = PORTS[bi].accent;
            const isHighlight = PULSE_LANES.includes(i);
            return (
              <path
                key={`lane${i}`}
                d={lp.d}
                fill="none"
                stroke={isHighlight ? ca : "#22d3ee"}
                strokeWidth={isHighlight ? "1.1" : "0.65"}
                strokeOpacity={isHighlight ? 0.38 : 0.18}
                strokeDasharray="8 6"
                strokeLinecap="round"
                className="lane-flow"
                style={{ animationDuration: `${2.2 + (i % 4) * 0.4}s`, animationDelay: `${(i * 0.3) % 1.5}s` }}
              />
            );
          })}

          {/* Cargo pulse dots (animated along lanes via JS state) */}
          {pulses.map((p, i) => {
            const lp = lanePaths[p.laneIdx];
            if (!lp) return null;
            const [x, y] = quadPoint(p.t, lp.x1, lp.y1, lp.cx, lp.cy, lp.x2, lp.y2);
            return (
              <circle
                key={`pulse${i}`}
                cx={x}
                cy={y}
                r={2.5}
                fill={p.color}
                opacity={0.92}
                filter="url(#glow-sm)"
              />
            );
          })}

          {/* Choke points */}
          {CHOKE_POINTS.map((cp, i) => (
            <g key={`choke${i}`}>
              {/* Rings */}
              <circle cx={cp.x} cy={cp.y} r={10} fill="none" stroke="#f59e0b" strokeWidth="1" strokeOpacity="0.3" />
              <circle cx={cp.x} cy={cp.y} r={5} fill="none" stroke="#f59e0b" strokeWidth="1.2" strokeOpacity="0.6" className="choke-blink" />
              <circle cx={cp.x} cy={cp.y} r={2.5} fill="#f59e0b" opacity={0.9} />
              {/* Label */}
              <text
                x={cp.x + 14}
                y={cp.y + 4}
                fontFamily="'JetBrains Mono', 'Courier New', monospace"
                fontSize="8.5"
                fill="#fbbf24"
                opacity={0.82}
                filter="url(#glow-text)"
              >
                {cp.label[lang]}
              </text>
            </g>
          ))}

          {/* Port nodes */}
          {PORTS.map((port, i) => {
            const x = px(port.x);
            const y = py(port.y);
            const r = 4 + port.size * 7;
            const isLarge = port.size > 0.85;
            const labelRight = port.x < 0.75;

            return (
              <g key={`port${i}`}>
                {/* Halo ring (large ports only) */}
                {isLarge && (
                  <circle
                    cx={x} cy={y}
                    r={r + 6}
                    fill="none"
                    stroke={port.accent}
                    strokeWidth="0.8"
                    strokeOpacity="0.25"
                    className="port-pulse"
                    style={{ animationDelay: `${i * 0.4}s` }}
                  />
                )}
                {/* Outer glow ring */}
                <circle
                  cx={x} cy={y}
                  r={r + 2}
                  fill={port.accent}
                  opacity={0.08}
                  filter="url(#glow-lg)"
                />
                {/* Core dot */}
                <circle
                  cx={x} cy={y}
                  r={r}
                  fill={port.accent}
                  opacity={0.18}
                />
                <circle
                  cx={x} cy={y}
                  r={r - 1}
                  fill="none"
                  stroke={port.accent}
                  strokeWidth="1"
                  strokeOpacity="0.55"
                />
                <circle
                  cx={x} cy={y}
                  r={Math.max(1.8, r * 0.38)}
                  fill={port.accent}
                  opacity={0.95}
                  filter="url(#glow-sm)"
                />

                {/* Label */}
                <text
                  x={labelRight ? x + r + 5 : x - r - 5}
                  y={y + 3.5}
                  fontFamily="'JetBrains Mono', 'Courier New', monospace"
                  fontSize={isLarge ? "9.5" : "8"}
                  fill={port.accent}
                  textAnchor={labelRight ? "start" : "end"}
                  opacity={0.85}
                  filter="url(#glow-text)"
                >
                  {port.name[lang]}
                </text>
              </g>
            );
          })}

          {/* Scan-line overlay */}
          <rect width={W} height={H} fill="url(#ocean-grad)" opacity={0.04} />

          {/* Corner HUD labels */}
          <text x="10" y="16" fontFamily="'JetBrains Mono', monospace" fontSize="7" fill="#3b82f6" opacity="0.45">
            {lang === "en" ? "MARITIME SHIPPING LANES" : "海上航运通道"}
          </text>
          <text x={W - 10} y="16" fontFamily="'JetBrains Mono', monospace" fontSize="7" fill="#3b82f6" opacity="0.45" textAnchor="end">
            {lang === "en" ? "EQUIRECTANGULAR PROJECTION" : "等经纬度投影"}
          </text>
          <text x="10" y={H - 8} fontFamily="'JetBrains Mono', monospace" fontSize="7" fill="#3b82f6" opacity="0.35">
            {lang === "en" ? "10 MAJOR PORTS · 15 LANES" : "10大港口 · 15条航道"}
          </text>
        </svg>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {LOGISTICS_STATS.map((stat, i) => (
          <div key={i} className="holo rounded-xl p-4 flex flex-col gap-1.5">
            <span
              className="mono text-2xl md:text-3xl font-bold leading-none"
              style={{ color: stat.accent }}
            >
              <T v={stat.value} />
            </span>
            <span className="display text-[0.78rem] text-steel-200 leading-snug">
              <T v={stat.label} />
            </span>
            <span className="mono text-[0.62rem] text-steel-500 leading-relaxed">
              <T v={stat.gloss} />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
