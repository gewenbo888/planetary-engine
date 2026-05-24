"use client";

import { useState, useRef, useEffect } from "react";
import { T, useLang } from "./lang";
import { ENERGY_SOURCES, ENERGY_SECTORS, ENERGY_STATS } from "./content";

// SVG layout constants
const W = 900;
const H = 460;
const PAD_LEFT = 30;
const PAD_RIGHT = 30;
const COL_LEFT_X = PAD_LEFT + 110;         // center of left node column
const COL_RIGHT_X = W - PAD_RIGHT - 110;   // center of right node column
const CORE_X = W / 2;
const CORE_Y = H / 2;
const CORE_R = 52;

// Bar node dimensions
const NODE_H_BASE = 28;                    // min bar height
const NODE_H_SCALE = 1.4;                  // scale factor with share
const NODE_W = 160;

function nodeHeight(share: number) {
  return NODE_H_BASE + share * NODE_H_SCALE;
}

// Compute y positions for a column so nodes are evenly spread
function columnPositions(shares: number[], total_h = H - 60): number[] {
  const heights = shares.map(nodeHeight);
  const totalNodeH = heights.reduce((a, b) => a + b, 0);
  const gap = (total_h - totalNodeH) / (shares.length + 1);
  const positions: number[] = [];
  let y = 30 + gap;
  for (let i = 0; i < heights.length; i++) {
    positions.push(y + heights[i] / 2);
    y += heights[i] + gap;
  }
  return positions;
}

// Cubic bezier path between a left node and the core
function pathToCore(
  fromX: number,
  fromY: number,
  side: "left" | "right"
): string {
  const cx1 = side === "left" ? fromX + (CORE_X - fromX) * 0.45 : fromX - (fromX - CORE_X) * 0.45;
  return `M ${fromX} ${fromY} C ${cx1} ${fromY}, ${CORE_X - (side === "left" ? 60 : -60)} ${CORE_Y}, ${
    CORE_X + (side === "left" ? -CORE_R - 4 : CORE_R + 4)
  } ${CORE_Y}`;
}

export default function PlanetaryMetabolism() {
  const { lang } = useLang();
  const [hoveredSource, setHoveredSource] = useState<string | null>(null);
  const [hoveredSector, setHoveredSector] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  // Track if SVG is in view for animation trigger
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const sourceShares = ENERGY_SOURCES.map((s) => s.share);
  const sectorShares = ENERGY_SECTORS.map((s) => s.share);
  const srcY = columnPositions(sourceShares);
  const secY = columnPositions(sectorShares);

  function srcOpacity(key: string) {
    if (!hoveredSource && !hoveredSector) return 1;
    return hoveredSource === key ? 1 : 0.25;
  }
  function secOpacity(key: string) {
    if (!hoveredSource && !hoveredSector) return 1;
    return hoveredSector === key ? 1 : 0.25;
  }
  function flowOpacity(srcKey: string) {
    if (!hoveredSource && !hoveredSector) return 0.72;
    return hoveredSource === srcKey ? 1 : 0.12;
  }
  function sectorFlowOpacity(secKey: string) {
    if (!hoveredSource && !hoveredSector) return 0.72;
    return hoveredSector === secKey ? 1 : 0.12;
  }

  return (
    <div className="holo rounded-2xl p-5 md:p-7 rise-in">
      {/* Header */}
      <div className="mb-1 label-mono">planetary metabolism · 行星代谢</div>
      <h2 className="display text-2xl text-steel-50 mb-5">
        <T v={{ en: "The river of power", zh: "能量之河" }} />
      </h2>

      {/* Flow diagram SVG */}
      <div className="w-full rounded-xl overflow-hidden" style={{ background: "rgba(3,6,15,0.6)" }}>
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          className="w-full"
          aria-label={lang === "en" ? "Planetary energy metabolism flow diagram" : "行星能量代谢流向图"}
          style={{ maxHeight: 480 }}
        >
          {/* ── Connector paths: sources → core ── */}
          {ENERGY_SOURCES.map((src, i) => {
            const sw = Math.max(1.2, (src.share / 31) * 5.5);
            const path = pathToCore(COL_LEFT_X + NODE_W / 2, srcY[i], "left");
            return (
              <g key={src.key} style={{ opacity: flowOpacity(src.key), transition: "opacity 0.25s" }}>
                {/* Background track */}
                <path d={path} fill="none" stroke={src.accent} strokeWidth={sw * 1.8} strokeOpacity={0.07} />
                {/* Animated flow line */}
                <path
                  d={path}
                  fill="none"
                  stroke={src.accent}
                  strokeWidth={sw}
                  strokeOpacity={0.85}
                  className="flow"
                />
              </g>
            );
          })}

          {/* ── Connector paths: core → sectors ── */}
          {ENERGY_SECTORS.map((sec, i) => {
            const sw = Math.max(1.2, (sec.share / 30) * 5.5);
            const path = pathToCore(COL_RIGHT_X - NODE_W / 2, secY[i], "right");
            return (
              <g key={sec.key} style={{ opacity: sectorFlowOpacity(sec.key), transition: "opacity 0.25s" }}>
                <path d={path} fill="none" stroke={sec.accent} strokeWidth={sw * 1.8} strokeOpacity={0.07} />
                <path
                  d={path}
                  fill="none"
                  stroke={sec.accent}
                  strokeWidth={sw}
                  strokeOpacity={0.85}
                  className="flow"
                  style={{ animationDelay: `${i * 0.22}s` }}
                />
              </g>
            );
          })}

          {/* ── Source node bars (left) ── */}
          {ENERGY_SOURCES.map((src, i) => {
            const h = nodeHeight(src.share);
            const x = COL_LEFT_X - NODE_W / 2;
            const y = srcY[i] - h / 2;
            const label = src.name[lang];
            return (
              <g
                key={src.key}
                style={{ opacity: srcOpacity(src.key), transition: "opacity 0.22s", cursor: "pointer" }}
                onMouseEnter={() => setHoveredSource(src.key)}
                onMouseLeave={() => setHoveredSource(null)}
              >
                {/* Bar background */}
                <rect
                  x={x}
                  y={y}
                  width={NODE_W}
                  height={h}
                  rx={5}
                  fill={src.accent}
                  fillOpacity={0.1}
                  stroke={src.accent}
                  strokeOpacity={0.38}
                  strokeWidth={1}
                />
                {/* Fill proportion */}
                <rect
                  x={x}
                  y={y}
                  width={visible ? NODE_W * (src.share / 40) : 0}
                  height={h}
                  rx={5}
                  fill={src.accent}
                  fillOpacity={0.22}
                  style={{ transition: "width 1s cubic-bezier(0.4,0,0.2,1)" }}
                />
                {/* Accent left edge */}
                <rect x={x} y={y + 3} width={3} height={h - 6} rx={1.5} fill={src.accent} fillOpacity={0.9} />
                {/* Name */}
                <text
                  x={x + 11}
                  y={srcY[i] - 4}
                  fill="#c8d8f0"
                  fontSize={11}
                  fontFamily="IBM Plex Mono, monospace"
                  fontWeight={500}
                >
                  {label}
                </text>
                {/* Share % */}
                <text
                  x={x + 11}
                  y={srcY[i] + 10}
                  fill={src.accent}
                  fontSize={10}
                  fontFamily="IBM Plex Mono, monospace"
                  opacity={0.9}
                >
                  {src.share}%
                </text>
              </g>
            );
          })}

          {/* ── Sector node bars (right) ── */}
          {ENERGY_SECTORS.map((sec, i) => {
            const h = nodeHeight(sec.share);
            const x = COL_RIGHT_X - NODE_W / 2;
            const y = secY[i] - h / 2;
            const label = sec.name[lang];
            return (
              <g
                key={sec.key}
                style={{ opacity: secOpacity(sec.key), transition: "opacity 0.22s", cursor: "pointer" }}
                onMouseEnter={() => setHoveredSector(sec.key)}
                onMouseLeave={() => setHoveredSector(null)}
              >
                <rect
                  x={x}
                  y={y}
                  width={NODE_W}
                  height={h}
                  rx={5}
                  fill={sec.accent}
                  fillOpacity={0.1}
                  stroke={sec.accent}
                  strokeOpacity={0.38}
                  strokeWidth={1}
                />
                <rect
                  x={x}
                  y={y}
                  width={visible ? NODE_W * (sec.share / 40) : 0}
                  height={h}
                  rx={5}
                  fill={sec.accent}
                  fillOpacity={0.22}
                  style={{ transition: "width 1s cubic-bezier(0.4,0,0.2,1)" }}
                />
                {/* Accent right edge */}
                <rect
                  x={x + NODE_W - 3}
                  y={y + 3}
                  width={3}
                  height={h - 6}
                  rx={1.5}
                  fill={sec.accent}
                  fillOpacity={0.9}
                />
                <text
                  x={x + 8}
                  y={secY[i] - 4}
                  fill="#c8d8f0"
                  fontSize={11}
                  fontFamily="IBM Plex Mono, monospace"
                  fontWeight={500}
                >
                  {label}
                </text>
                <text
                  x={x + 8}
                  y={secY[i] + 10}
                  fill={sec.accent}
                  fontSize={10}
                  fontFamily="IBM Plex Mono, monospace"
                  opacity={0.9}
                >
                  {sec.share}%
                </text>
              </g>
            );
          })}

          {/* ── Core circle ── */}
          {/* Outer glow rings */}
          <circle cx={CORE_X} cy={CORE_Y} r={CORE_R + 28} fill="none" stroke="#3b82f6" strokeOpacity={0.07} strokeWidth={18} />
          <circle cx={CORE_X} cy={CORE_Y} r={CORE_R + 14} fill="none" stroke="#22d3ee" strokeOpacity={0.09} strokeWidth={8} />
          {/* Core body */}
          <circle
            cx={CORE_X}
            cy={CORE_Y}
            r={CORE_R}
            fill="rgba(10,22,44,0.92)"
            stroke="#3b82f6"
            strokeOpacity={0.55}
            strokeWidth={1.5}
            className="pulse"
          />
          {/* Inner ring */}
          <circle
            cx={CORE_X}
            cy={CORE_Y}
            r={CORE_R - 10}
            fill="none"
            stroke="#22d3ee"
            strokeOpacity={0.22}
            strokeWidth={1}
            strokeDasharray="3 5"
          />
          {/* Core label */}
          <text
            x={CORE_X}
            y={CORE_Y - 10}
            textAnchor="middle"
            fill="#fbbf24"
            fontSize={15}
            fontFamily="IBM Plex Mono, monospace"
            fontWeight={700}
            letterSpacing="0.04em"
          >
            ~18 TW
          </text>
          <text
            x={CORE_X}
            y={CORE_Y + 7}
            textAnchor="middle"
            fill="#93c5fd"
            fontSize={8}
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="0.12em"
          >
            {lang === "en" ? "PLANETARY" : "行星代谢"}
          </text>
          {lang === "en" && (
            <text
              x={CORE_X}
              y={CORE_Y + 19}
              textAnchor="middle"
              fill="#93c5fd"
              fontSize={8}
              fontFamily="IBM Plex Mono, monospace"
              letterSpacing="0.12em"
            >
              METABOLISM
            </text>
          )}

          {/* Column labels */}
          <text x={COL_LEFT_X} y={18} textAnchor="middle" fill="#67e8f9" fontSize={8.5} fontFamily="IBM Plex Mono, monospace" letterSpacing="0.2em" textDecoration="none">
            {lang === "en" ? "SOURCES" : "来源"}
          </text>
          <text x={COL_RIGHT_X} y={18} textAnchor="middle" fill="#67e8f9" fontSize={8.5} fontFamily="IBM Plex Mono, monospace" letterSpacing="0.2em">
            {lang === "en" ? "SECTORS" : "部门"}
          </text>

          {/* Scan line overlay */}
          <defs>
            <linearGradient id="scanline" x1="0" y1="0" x2="0" y2="1" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
              <stop offset="48%" stopColor="#3b82f6" stopOpacity="0.03" />
              <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.07" />
              <stop offset="52%" stopColor="#3b82f6" stopOpacity="0.03" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Stat cards */}
      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        {ENERGY_STATS.map((stat) => (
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
