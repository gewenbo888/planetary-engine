"use client";

import { useEffect, useRef, useState } from "react";
import { T, useLang } from "./lang";
import { INFO_LAYERS, INFO_STATS } from "./content";

/* ------------------------------------------------------------------ */
/* Graph layout constants                                               */
/* ------------------------------------------------------------------ */
const W = 760;
const H = 520;
const CX = W / 2;
const CY = H / 2 - 10;
const CORE_R = 26;

/* Sub-node counts per layer */
const SUB_COUNTS = [7, 6, 8, 5, 6];

/* Pre-computed static positions – deterministic, no random at render */
function buildGraph() {
  type Node = {
    id: string;
    layerIdx: number;
    x: number;
    y: number;
    r: number;
    accent: string;
  };
  type Edge = {
    from: string;
    to: string;
    layerIdx: number;
  };

  const nodes: Node[] = [];
  const edges: Edge[] = [];

  // Place 5 cluster hub nodes in a pentagon ring around core
  const clusterR = 148;
  const subR = 70;

  const hubAngles = INFO_LAYERS.map((_, li) => (2 * Math.PI * li) / INFO_LAYERS.length - Math.PI / 2);

  const hubs: Node[] = INFO_LAYERS.map((layer, li) => {
    const a = hubAngles[li];
    return {
      id: `hub-${layer.key}`,
      layerIdx: li,
      x: CX + clusterR * Math.cos(a),
      y: CY + clusterR * Math.sin(a),
      r: 9,
      accent: layer.accent,
    };
  });

  hubs.forEach((h) => nodes.push(h));

  // Edge: core → each hub
  hubs.forEach((h) => {
    edges.push({ from: "core", to: h.id, layerIdx: h.layerIdx });
  });

  // Sub-nodes per hub
  INFO_LAYERS.forEach((layer, li) => {
    const hub = hubs[li];
    const count = SUB_COUNTS[li];
    for (let si = 0; si < count; si++) {
      const baseAngle = hubAngles[li];
      const spread = Math.PI * 0.55;
      const a = baseAngle + spread * (si / (count - 1) - 0.5);
      // Alternate between two radii for visual depth
      const dist = subR + (si % 2 === 0 ? 0 : 22);
      const node: Node = {
        id: `${layer.key}-${si}`,
        layerIdx: li,
        x: hub.x + dist * Math.cos(a),
        y: hub.y + dist * Math.sin(a),
        r: 3 + (si % 3 === 0 ? 1.5 : 0),
        accent: layer.accent,
      };
      nodes.push(node);
      // Edge: hub → sub
      edges.push({ from: hub.id, to: node.id, layerIdx: li });
    }
  });

  // A few cross-cluster edges (sibling hubs only)
  for (let li = 0; li < INFO_LAYERS.length; li++) {
    const nextLi = (li + 1) % INFO_LAYERS.length;
    edges.push({ from: hubs[li].id, to: hubs[nextLi].id, layerIdx: li });
  }

  return { nodes, edges, hubs };
}

const GRAPH = buildGraph();

/* Packet animation: each packet tracks progress 0→1 along an edge */
type Packet = {
  id: number;
  edgeIdx: number;
  t: number; // 0..1
  speed: number;
  accent: string;
};

let _pid = 0;
const PACKET_CAP = 22;

/* ------------------------------------------------------------------ */
export default function DigitalNervousSystem() {
  const { lang } = useLang();
  const svgRef = useRef<SVGSVGElement>(null);
  const packetsRef = useRef<Packet[]>([]);
  const rafRef = useRef<number | null>(null);
  const lastRef = useRef<number>(0);
  const [, setTick] = useState(0);

  /* Resolve node positions by id (core + graph nodes) */
  const posOf = (id: string): { x: number; y: number } => {
    if (id === "core") return { x: CX, y: CY };
    const n = GRAPH.nodes.find((n) => n.id === id);
    return n ? { x: n.x, y: n.y } : { x: CX, y: CY };
  };

  useEffect(() => {
    const edges = GRAPH.edges;

    const spawn = () => {
      if (packetsRef.current.length >= PACKET_CAP) return;
      const ei = Math.floor(Math.random() * edges.length);
      const edge = edges[ei];
      const layer = INFO_LAYERS[edge.layerIdx];
      packetsRef.current.push({
        id: _pid++,
        edgeIdx: ei,
        t: 0,
        speed: 0.18 + Math.random() * 0.22,
        accent: layer.accent,
      });
    };

    // Seed initial packets
    for (let i = 0; i < 10; i++) {
      spawn();
      packetsRef.current[packetsRef.current.length - 1].t = Math.random();
    }

    const tick = (now: number) => {
      const dt = Math.min((now - lastRef.current) / 1000, 0.05);
      lastRef.current = now;

      packetsRef.current = packetsRef.current.filter((p) => {
        p.t += p.speed * dt;
        return p.t < 1;
      });

      // Randomly spawn
      if (Math.random() < 0.4 && packetsRef.current.length < PACKET_CAP) spawn();

      setTick((x) => x + 1);
      rafRef.current = requestAnimationFrame(tick);
    };

    lastRef.current = performance.now();
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div className="holo rounded-2xl p-5 md:p-7">
      {/* Header */}
      <div className="mb-5">
        <p className="label-mono mb-1 ion-text">
          {lang === "zh"
            ? "数字神经系统 · digital nervous system"
            : "digital nervous system · 数字神经系统"}
        </p>
        <h2 className="display text-2xl md:text-3xl text-steel-100">
          <T v={{ en: "Earth's nervous system", zh: "地球的神经系统" }} />
        </h2>
      </div>

      {/* Network SVG */}
      <div className="w-full overflow-hidden rounded-xl bg-space-950/60 mb-5 border border-orbit-500/10">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          className="w-full h-auto"
          aria-label={lang === "zh" ? "行星神经网络图" : "Planetary nervous network graph"}
        >
          {/* Subtle grid lines */}
          <defs>
            <radialGradient id="coreGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.95" />
              <stop offset="60%" stopColor="#3b82f6" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#1e3a5f" stopOpacity="0.2" />
            </radialGradient>
            <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#60a5fa" stopOpacity="0" />
            </radialGradient>
            <filter id="blur4">
              <feGaussianBlur stdDeviation="4" />
            </filter>
            <filter id="blur2">
              <feGaussianBlur stdDeviation="2" />
            </filter>
          </defs>

          {/* Core glow halo */}
          <circle cx={CX} cy={CY} r={52} fill="url(#coreGlow)" filter="url(#blur4)" />

          {/* Edges */}
          {GRAPH.edges.map((edge, ei) => {
            const a = posOf(edge.from);
            const b = posOf(edge.to);
            const layer = INFO_LAYERS[edge.layerIdx];
            return (
              <line
                key={`e-${ei}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={layer.accent}
                strokeWidth={0.8}
                strokeOpacity={0.22}
              />
            );
          })}

          {/* Animated packets */}
          {packetsRef.current.map((p) => {
            const edge = GRAPH.edges[p.edgeIdx];
            if (!edge) return null;
            const a = posOf(edge.from);
            const b = posOf(edge.to);
            const t = p.t;
            const px = a.x + (b.x - a.x) * t;
            const py = a.y + (b.y - a.y) * t;
            return (
              <g key={p.id}>
                {/* Glow trail */}
                <circle cx={px} cy={py} r={4} fill={p.accent} opacity={0.18} filter="url(#blur2)" />
                {/* Packet dot */}
                <circle cx={px} cy={py} r={2} fill={p.accent} opacity={0.9} />
              </g>
            );
          })}

          {/* Sub-nodes */}
          {GRAPH.nodes
            .filter((n) => !n.id.startsWith("hub-"))
            .map((node) => (
              <circle
                key={node.id}
                cx={node.x}
                cy={node.y}
                r={node.r}
                fill={node.accent}
                fillOpacity={0.55}
                stroke={node.accent}
                strokeWidth={0.5}
                strokeOpacity={0.6}
              />
            ))}

          {/* Hub nodes */}
          {GRAPH.hubs.map((hub) => (
            <g key={hub.id}>
              <circle
                cx={hub.x}
                cy={hub.y}
                r={hub.r + 5}
                fill={hub.accent}
                fillOpacity={0.08}
                filter="url(#blur2)"
              />
              <circle
                cx={hub.x}
                cy={hub.y}
                r={hub.r}
                fill={hub.accent}
                fillOpacity={0.75}
                stroke={hub.accent}
                strokeWidth={1.2}
                strokeOpacity={0.9}
              />
            </g>
          ))}

          {/* Core planet node */}
          <circle cx={CX} cy={CY} r={CORE_R + 8} fill="url(#coreGlow)" filter="url(#blur4)" className="pulse" />
          <circle
            cx={CX}
            cy={CY}
            r={CORE_R}
            fill="url(#coreGrad)"
            stroke="#60a5fa"
            strokeWidth={1.5}
            strokeOpacity={0.7}
            className="pulse"
          />
          {/* Core icon — simplified globe lines */}
          <ellipse cx={CX} cy={CY} rx={CORE_R - 3} ry={7} fill="none" stroke="#bfdbfe" strokeWidth={0.8} strokeOpacity={0.5} />
          <line x1={CX} y1={CY - CORE_R + 3} x2={CX} y2={CY + CORE_R - 3} stroke="#bfdbfe" strokeWidth={0.8} strokeOpacity={0.5} />
          <text
            x={CX}
            y={CY + CORE_R + 14}
            textAnchor="middle"
            fill="#93c5fd"
            fontSize={9}
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing={1.5}
            opacity={0.85}
          >
            EARTH
          </text>
        </svg>
      </div>

      {/* Legend */}
      <div className="mb-5">
        <p className="label-mono mb-2.5" style={{ color: "#67e8f9" }}>
          {lang === "zh" ? "图层" : "layers"}
        </p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {INFO_LAYERS.map((layer) => (
            <div key={layer.key} className="flex items-start gap-2 min-w-[140px]">
              <span
                className="mt-0.5 shrink-0 inline-block w-2.5 h-2.5 rounded-full"
                style={{ background: layer.accent, boxShadow: `0 0 6px ${layer.accent}` }}
              />
              <div>
                <span className="display text-xs text-steel-200">
                  <T v={layer.name} />
                </span>
                <p className="text-[0.62rem] text-steel-500 leading-snug mt-0.5 max-w-[180px]">
                  <T v={layer.gloss} />
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="rule-orbit h-px mb-5" />

      {/* Stats cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {INFO_STATS.map((stat, i) => (
          <div
            key={i}
            className="holo rounded-xl p-3.5 flex flex-col gap-1"
            style={{ borderColor: stat.accent + "28" }}
          >
            <span
              className="mono text-xl font-bold leading-none"
              style={{ color: stat.accent }}
            >
              <T v={stat.value} />
            </span>
            <span className="display text-xs text-steel-200 leading-snug">
              <T v={stat.label} />
            </span>
            <p className="text-[0.6rem] text-steel-500 leading-snug mt-0.5">
              <T v={stat.gloss} />
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
