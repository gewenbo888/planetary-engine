"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { T, useLang } from "./lang";
import { CONTROL_STACK, AUTONOMY_LEVELS } from "./content";

/* ─── hexagon geometry ───────────────────────────────── */
const HEX_CX = 200;
const HEX_CY = 200;
const HEX_R  = 120; // center-to-node distance

function hexNodePos(index: number): { x: number; y: number } {
  // Start at top (−90°), go clockwise
  const angleDeg = index * 60 - 90;
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: HEX_CX + HEX_R * Math.cos(rad),
    y: HEX_CY + HEX_R * Math.sin(rad),
  };
}

const NODE_R = 28; // node circle radius

/** Cubic bezier arc between two nodes, curving outward. */
function arcPath(from: number, to: number): string {
  const p0 = hexNodePos(from);
  const p1 = hexNodePos(to);
  // Midpoint, then push outward from center for a gentle arc
  const mx = (p0.x + p1.x) / 2;
  const my = (p0.y + p1.y) / 2;
  const dx = mx - HEX_CX;
  const dy = my - HEX_CY;
  const len = Math.sqrt(dx * dx + dy * dy) || 1;
  const cpx = mx + (dx / len) * 22;
  const cpy = my + (dy / len) * 22;
  return `M ${p0.x} ${p0.y} Q ${cpx} ${cpy} ${p1.x} ${p1.y}`;
}

/* ─── machine vs human threshold per level ────────────── */
// At Lx, nodes 0..(x-1) are "machine-run"
function machineCount(lvlIndex: number): number {
  return lvlIndex; // L0→0, L1→1, ..., L5→6
}

/* ─── animated pulse along arcs ─────────────────────── */
// 6 arcs: sense(0)→data(1)→twin(2)→decide(3)→act(4)→feedback(5)→sense(0)
const ARCS = [0, 1, 2, 3, 4, 5].map(i => ({
  from: i,
  to: (i + 1) % 6,
}));
const CYCLE_MS = 3600; // full loop period

export default function AutonomyStack() {
  const { lang } = useLang();
  const [lvlIndex, setLvlIndex] = useState(2);
  const [selectedNode, setSelectedNode] = useState<number | null>(null);
  const [hoveredNode, setHoveredNode] = useState<number | null>(null);

  // Pulse animation: 0..1 progress along full cycle
  const [pulseT, setPulseT] = useState(0);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);

  const animatePulse = useCallback((ts: number) => {
    if (startRef.current === null) startRef.current = ts;
    const elapsed = (ts - startRef.current) % CYCLE_MS;
    setPulseT(elapsed / CYCLE_MS);
    rafRef.current = requestAnimationFrame(animatePulse);
  }, []);

  useEffect(() => {
    rafRef.current = requestAnimationFrame(animatePulse);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [animatePulse]);

  const activeNode = hoveredNode !== null ? hoveredNode : selectedNode;
  const currentLevel = AUTONOMY_LEVELS[lvlIndex];
  const mc = machineCount(lvlIndex);

  // Determine which arc segment the pulse is in and its position
  const arcCount = ARCS.length;
  const segT = pulseT * arcCount;
  const arcIndex = Math.floor(segT) % arcCount;
  const segProgress = segT - Math.floor(segT); // 0..1 within current arc

  // Compute pulse position on current arc
  function getPulseXY(): { x: number; y: number } {
    const arc = ARCS[arcIndex];
    const p0 = hexNodePos(arc.from);
    const p1 = hexNodePos(arc.to);
    const mx = (p0.x + p1.x) / 2;
    const my = (p0.y + p1.y) / 2;
    const dx = mx - HEX_CX;
    const dy = my - HEX_CY;
    const len = Math.sqrt(dx * dx + dy * dy) || 1;
    const cpx = mx + (dx / len) * 22;
    const cpy = my + (dy / len) * 22;
    // Quadratic bezier interpolation
    const t = segProgress;
    const px = (1 - t) * (1 - t) * p0.x + 2 * (1 - t) * t * cpx + t * t * p1.x;
    const py = (1 - t) * (1 - t) * p0.y + 2 * (1 - t) * t * cpy + t * t * p1.y;
    return { x: px, y: py };
  }

  const pulsePos = getPulseXY();
  const pulseColor = mc === 6 ? "#ef4444" : mc >= 4 ? "#fbbf24" : "#22d3ee";

  function nodeColor(index: number): string {
    if (index < mc) {
      return CONTROL_STACK[index].accent;
    }
    return "#3a5470"; // human/steel tint
  }

  function nodeLabel(index: number): string {
    return index < mc
      ? (lang === "zh" ? "机器" : "MACH")
      : (lang === "zh" ? "人工" : "HUMAN");
  }

  return (
    <div className="holo rounded-2xl p-5 md:p-7">
      {/* Header */}
      <div className="mb-6">
        <p className="label-mono mb-1 orbit-text">
          {lang === "zh"
            ? "自主层级 · autonomy stack"
            : "autonomy stack · 自主层级"}
        </p>
        <h2 className="display text-2xl md:text-3xl text-steel-100">
          <T v={{ en: "The operating layer under civilization", zh: "文明之下的操作层" }} />
        </h2>
      </div>

      {/* Main layout: loop + autonomy panel */}
      <div className="flex flex-col lg:flex-row gap-6 items-start">

        {/* ── CONTROL LOOP SVG ── */}
        <div className="w-full lg:w-auto flex-shrink-0 flex flex-col items-center gap-3">
          <p className="mono text-[0.6rem] uppercase tracking-widest text-steel-600">
            {lang === "zh" ? "闭合控制回路" : "closed control loop"}
          </p>
          <svg
            viewBox="0 0 400 400"
            className="w-full max-w-[340px]"
            style={{ overflow: "visible" }}
          >
            <defs>
              <marker id="arrowhead" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
                <polygon points="0 0, 7 3.5, 0 7" fill="#22d3ee" fillOpacity="0.6" />
              </marker>
              <marker id="arrowhead-machine" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
                <polygon points="0 0, 7 3.5, 0 7" fill="#60a5fa" fillOpacity="0.8" />
              </marker>
              <filter id="node-glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter id="pulse-glow" x="-100%" y="-100%" width="300%" height="300%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Background hex outline */}
            <polygon
              points={[0,1,2,3,4,5].map(i => {
                const p = hexNodePos(i);
                return `${p.x},${p.y}`;
              }).join(" ")}
              fill="none"
              stroke="#1e3a55"
              strokeWidth="1"
              strokeDasharray="3 4"
              opacity="0.6"
            />

            {/* Arc paths */}
            {ARCS.map((arc, i) => {
              const isMachine = arc.from < mc && arc.to <= mc;
              return (
                <path
                  key={i}
                  d={arcPath(arc.from, arc.to)}
                  fill="none"
                  stroke={isMachine ? CONTROL_STACK[arc.from].accent : "#2a4060"}
                  strokeWidth={isMachine ? 1.8 : 1.2}
                  strokeOpacity={isMachine ? 0.65 : 0.35}
                  markerEnd={isMachine ? "url(#arrowhead-machine)" : "url(#arrowhead)"}
                  style={{ transition: "stroke 0.5s, stroke-opacity 0.5s" }}
                />
              );
            })}

            {/* Pulse dot */}
            <circle
              cx={pulsePos.x}
              cy={pulsePos.y}
              r="5"
              fill={pulseColor}
              filter="url(#pulse-glow)"
              opacity="0.9"
            />
            <circle
              cx={pulsePos.x}
              cy={pulsePos.y}
              r="2.5"
              fill="#ffffff"
              opacity="0.9"
            />

            {/* Node circles */}
            {CONTROL_STACK.map((stage, i) => {
              const pos = hexNodePos(i);
              const isActive = activeNode === i;
              const isMachine = i < mc;
              const color = nodeColor(i);
              const isHovered = hoveredNode === i;

              return (
                <g
                  key={stage.key}
                  style={{ cursor: "pointer" }}
                  onMouseEnter={() => setHoveredNode(i)}
                  onMouseLeave={() => setHoveredNode(null)}
                  onClick={() => setSelectedNode(prev => prev === i ? null : i)}
                >
                  {/* Outer glow ring for machine nodes */}
                  {isMachine && (
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={NODE_R + 5}
                      fill="none"
                      stroke={color}
                      strokeWidth="1"
                      strokeOpacity="0.3"
                    />
                  )}
                  {/* Node body */}
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r={NODE_R}
                    fill={isMachine ? color + "22" : "#101c2c"}
                    stroke={color}
                    strokeWidth={isActive ? 2.5 : isMachine ? 1.8 : 1}
                    strokeOpacity={isActive ? 1 : isMachine ? 0.7 : 0.35}
                    filter={isActive || isHovered ? "url(#node-glow)" : undefined}
                    style={{ transition: "stroke-width 0.2s, stroke-opacity 0.3s" }}
                  />
                  {/* Stage name */}
                  <text
                    x={pos.x}
                    y={pos.y - 5}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill={isMachine ? color : "#4a6a8a"}
                    fontSize="9.5"
                    fontFamily="monospace"
                    fontWeight="600"
                    letterSpacing="0.03em"
                    style={{ transition: "fill 0.3s" }}
                  >
                    {lang === "zh" ? stage.name.zh : stage.name.en}
                  </text>
                  {/* Human/machine badge */}
                  <text
                    x={pos.x}
                    y={pos.y + 9}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill={isMachine ? color + "bb" : "#2a4a6a"}
                    fontSize="6.5"
                    fontFamily="monospace"
                    letterSpacing="0.08em"
                    style={{ transition: "fill 0.3s" }}
                  >
                    {nodeLabel(i)}
                  </text>
                </g>
              );
            })}

            {/* Center level indicator */}
            <circle cx={HEX_CX} cy={HEX_CY} r={36} fill="#060e1a" stroke="#1e3a55" strokeWidth="1" />
            <text x={HEX_CX} y={HEX_CY - 7} textAnchor="middle" fill="#22d3ee" fontSize="16" fontFamily="monospace" fontWeight="700">
              {currentLevel.lvl}
            </text>
            <text x={HEX_CX} y={HEX_CY + 10} textAnchor="middle" fill="#8ab0cc" fontSize="7" fontFamily="monospace" letterSpacing="0.06em">
              {lang === "zh" ? "自主" : "AUTONOMY"}
            </text>
          </svg>

          {/* Node detail callout */}
          {activeNode !== null && (
            <div
              className="w-full max-w-[340px] rounded-lg border p-3 transition-all duration-300"
              style={{
                borderColor: nodeColor(activeNode) + "55",
                background: nodeColor(activeNode) + "0d",
              }}
            >
              <div className="flex items-center gap-2 mb-1.5">
                <div
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ background: nodeColor(activeNode) }}
                />
                <span
                  className="display text-sm font-semibold"
                  style={{ color: nodeColor(activeNode) }}
                >
                  <T v={CONTROL_STACK[activeNode].name} />
                </span>
                <span
                  className="mono text-[0.55rem] uppercase tracking-wider px-1.5 py-0.5 rounded-sm ml-auto"
                  style={{
                    background: nodeColor(activeNode) + "20",
                    color: nodeColor(activeNode),
                    border: `1px solid ${nodeColor(activeNode)}40`,
                  }}
                >
                  {nodeLabel(activeNode)}
                </span>
              </div>
              <p className="text-[0.68rem] leading-snug text-steel-400">
                <T v={CONTROL_STACK[activeNode].gloss} />
              </p>
            </div>
          )}
        </div>

        {/* ── AUTONOMY LEVEL PANEL ── */}
        <div className="flex-1 flex flex-col gap-4 min-w-0">
          <p className="mono text-[0.6rem] uppercase tracking-widest text-steel-600">
            {lang === "zh" ? "自主等级" : "autonomy level"}
          </p>

          {/* Level steps */}
          <div className="flex flex-col gap-1">
            {AUTONOMY_LEVELS.map((lv, i) => {
              const isActive = i === lvlIndex;
              const isMachineZone = i >= 4;
              const isL5 = i === 5;

              return (
                <button
                  key={lv.lvl}
                  onClick={() => { setLvlIndex(i); setSelectedNode(null); }}
                  className="flex items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-all duration-250 group"
                  style={{
                    background: isActive
                      ? (isL5 ? "#2d0808" : isMachineZone ? "#0a1a30" : "#071422")
                      : "transparent",
                    boxShadow: isActive
                      ? `0 0 0 1px ${isL5 ? "#ef444455" : isMachineZone ? "#fbbf2440" : "#22d3ee30"}`
                      : "none",
                  }}
                >
                  {/* Level badge */}
                  <span
                    className="mono text-[0.65rem] font-bold w-6 shrink-0 pt-0.5"
                    style={{
                      color: isActive
                        ? (isL5 ? "#f87171" : isMachineZone ? "#fbbf24" : "#22d3ee")
                        : "#2a4060",
                    }}
                  >
                    {lv.lvl}
                  </span>
                  {/* Text */}
                  <div className="flex-1 min-w-0">
                    <div
                      className="display text-sm font-semibold mb-0.5 transition-colors"
                      style={{
                        color: isActive
                          ? (isL5 ? "#fca5a5" : isMachineZone ? "#fcd34d" : "#e2e8f0")
                          : "#3a5a78",
                      }}
                    >
                      <T v={lv.name} />
                    </div>
                    {isActive && (
                      <p
                        className="text-[0.67rem] leading-snug"
                        style={{ color: isL5 ? "#fca5a5" : isMachineZone ? "#fde68a" : "#7ab0d0" }}
                      >
                        <T v={lv.gloss} />
                      </p>
                    )}
                  </div>
                  {/* Machine count indicator */}
                  <div className="flex gap-0.5 items-center shrink-0 pt-1">
                    {CONTROL_STACK.map((_, ni) => (
                      <div
                        key={ni}
                        className="w-1.5 h-1.5 rounded-full transition-all duration-300"
                        style={{
                          background: ni < i
                            ? CONTROL_STACK[ni].accent
                            : "#1a3050",
                          opacity: isActive ? 1 : 0.5,
                        }}
                      />
                    ))}
                  </div>
                </button>
              );
            })}
          </div>

          {/* L5 warning callout */}
          {lvlIndex === 5 && (
            <div
              className="rounded-xl border p-4"
              style={{ borderColor: "#ef444455", background: "#1a02020e" }}
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-red-400 pulse shrink-0" />
                <span className="mono text-[0.6rem] uppercase tracking-widest" style={{ color: "#f87171" }}>
                  {lang === "zh" ? "最深的治理之问" : "deepest governance question"}
                </span>
              </div>
              <p className="text-[0.7rem] leading-relaxed" style={{ color: "#fca5a5" }}>
                <T v={{
                  en: "At L5, the system runs itself end to end. AI speed exceeds human oversight. The central design challenge: how to remain meaningfully in command of a planet increasingly steered at machine speed — with auditable goals, transparent loops, and a hand still on the master switch.",
                  zh: "在L5，系统端到端自行运行。AI速度超出了人类的监督能力。核心的设计挑战在于：在一颗正以机器速度被驾驭的行星上，如何以可审计的目标、透明的回路，以及一只仍按着总开关的手，保持有意义的指挥权。",
                }} />
              </p>
            </div>
          )}

          {/* Machine/human split readout */}
          <div className="rounded-xl border border-space-700/50 p-3 bg-space-900/40">
            <p className="mono text-[0.58rem] uppercase tracking-widest text-steel-600 mb-2">
              {lang === "zh" ? "当前层级分布" : "current loop distribution"}
            </p>
            <div className="flex gap-2 items-center mb-2">
              <div className="flex-1 h-2 rounded-full overflow-hidden bg-space-800">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${(mc / 6) * 100}%`,
                    background: mc === 6
                      ? "linear-gradient(90deg, #ef4444, #f87171)"
                      : mc >= 4
                        ? "linear-gradient(90deg, #fbbf24, #fde68a)"
                        : "linear-gradient(90deg, #22d3ee, #60a5fa)",
                  }}
                />
              </div>
              <span className="mono text-[0.65rem] text-steel-400 whitespace-nowrap">
                {mc}/{6} {lang === "zh" ? "机器" : "machine"}
              </span>
            </div>
            <div className="flex gap-3 flex-wrap">
              {CONTROL_STACK.map((stage, i) => (
                <div key={stage.key} className="flex items-center gap-1">
                  <div
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{
                      background: i < mc ? stage.accent : "#2a4060",
                      boxShadow: i < mc ? `0 0 4px ${stage.accent}88` : "none",
                    }}
                  />
                  <span
                    className="mono text-[0.55rem]"
                    style={{ color: i < mc ? stage.accent + "cc" : "#2a4060" }}
                  >
                    <T v={stage.name} />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="rule-orbit my-5" />

      {/* Caption */}
      <p className="text-[0.72rem] leading-relaxed text-steel-500 max-w-2xl">
        <T v={{
          en: "Every planetary system — the grid, the logistics network, the food supply — runs on some version of this loop: sense the state, build a model, decide, act, and close the feedback. The level of autonomy describes how much of the loop runs itself. At L5, the planet is managed by a machine layer that moves faster than any human institution can track.",
          zh: "每一个行星系统——电网、物流网络、粮食供给——都在某种形式的这个回路上运行：感知状态、构建模型、决策、执行、闭合反馈。自主等级描述了这个回路有多少在自行运转。在L5，行星由一层机器系统管理，其速度超过任何人类机构所能追踪的。",
        }} />
      </p>
    </div>
  );
}
