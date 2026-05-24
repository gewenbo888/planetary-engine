"use client";

import { useEffect, useRef } from "react";

// Color palette
const AZURE = { r: 59, g: 130, b: 246 };
const CYAN = { r: 34, g: 211, b: 238 };
const AMBER = { r: 251, g: 191, b: 36 };
const GREEN = { r: 52, g: 211, b: 153 };
const STEEL = { r: 147, g: 197, b: 253 };

function rgba(c: { r: number; g: number; b: number }, a: number) {
  return `rgba(${c.r},${c.g},${c.b},${a})`;
}

interface Star {
  x: number;
  y: number;
  r: number;
  twinkle: number;
  phase: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: { r: number; g: number; b: number };
  alpha: number;
  trail: { x: number; y: number }[];
  maxTrail: number;
}

interface OrbitalRing {
  tiltX: number;
  tiltY: number;
  rx: number;
  ry: number;
  speed: number;
  angle: number;
  color: { r: number; g: number; b: number };
  trailLength: number;
  trail: { x: number; y: number }[];
}

interface InfraArc {
  sx: number;
  sy: number;
  ex: number;
  ey: number;
  cx: number;
  cy: number;
  color: { r: number; g: number; b: number };
  pulseT: number;
  pulseSpeed: number;
  pulseActive: boolean;
  pulseTimer: number;
  pulseInterval: number;
}

export default function PlanetField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let W = 0;
    let H = 0;

    // Scene state
    let stars: Star[] = [];
    let particles: Particle[] = [];
    let orbitalRings: OrbitalRing[] = [];
    let infraArcs: InfraArc[] = [];
    let planetAngle = 0;

    // Planet center: ~72% x, ~38% y
    let px = 0;
    let py = 0;
    let pradius = 0;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas!.clientWidth;
      H = canvas!.clientHeight;
      canvas!.width = W * dpr;
      canvas!.height = H * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      init();
    }

    function init() {
      px = W * 0.7;
      py = H * 0.38;
      pradius = Math.min(W, H) * 0.17;

      // Stars
      stars = [];
      const starCount = Math.min(Math.floor((W * H) / 4000), 280);
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * W,
          y: Math.random() * H,
          r: Math.random() * 1.2 + 0.2,
          twinkle: Math.random() * 0.4 + 0.1,
          phase: Math.random() * Math.PI * 2,
        });
      }

      // Particles
      particles = [];
      const partCount = Math.min(60, Math.floor((W * H) / 14000));
      const partColors = [AZURE, CYAN, STEEL, GREEN];
      for (let i = 0; i < partCount; i++) {
        const c = partColors[Math.floor(Math.random() * partColors.length)];
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.15 + Math.random() * 0.25;
        particles.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: c,
          alpha: 0.15 + Math.random() * 0.25,
          trail: [],
          maxTrail: 8 + Math.floor(Math.random() * 10),
        });
      }

      // Orbital rings
      orbitalRings = [
        {
          tiltX: 0.28,
          tiltY: 0.72,
          rx: pradius * 1.38,
          ry: pradius * 0.38,
          speed: 0.0008,
          angle: 0,
          color: CYAN,
          trailLength: 18,
          trail: [],
        },
        {
          tiltX: -0.45,
          tiltY: 0.65,
          rx: pradius * 1.62,
          ry: pradius * 0.44,
          speed: 0.00055,
          angle: Math.PI * 0.6,
          color: AZURE,
          trailLength: 14,
          trail: [],
        },
        {
          tiltX: 0.6,
          tiltY: 0.55,
          rx: pradius * 1.82,
          ry: pradius * 0.32,
          speed: 0.00035,
          angle: Math.PI * 1.3,
          color: STEEL,
          trailLength: 10,
          trail: [],
        },
      ];

      // Infrastructure arcs: generate points near planet's equator edge, spread outward
      infraArcs = [];
      const numArcs = 6 + Math.floor(Math.random() * 3);
      const arcColors = [CYAN, AZURE, AMBER, CYAN, AZURE, CYAN, AZURE, GREEN, AMBER];
      for (let i = 0; i < numArcs; i++) {
        const a1 = Math.random() * Math.PI * 2;
        const a2 = a1 + (Math.random() * 1.2 + 0.5) * (Math.random() < 0.5 ? 1 : -1);
        const spread = pradius * (1.05 + Math.random() * 0.35);
        const sx = px + Math.cos(a1) * spread;
        const sy = py + Math.sin(a1) * spread * 0.55;
        const ex = px + Math.cos(a2) * spread;
        const ey = py + Math.sin(a2) * spread * 0.55;
        // control point lifted toward viewer
        const mx = (sx + ex) / 2;
        const my = (sy + ey) / 2;
        const lift = -(Math.random() * pradius * 0.6 + pradius * 0.2);
        infraArcs.push({
          sx,
          sy,
          ex,
          ey,
          cx: mx + (Math.random() - 0.5) * pradius * 0.4,
          cy: my + lift,
          color: arcColors[i % arcColors.length],
          pulseT: 0,
          pulseSpeed: 0.0025 + Math.random() * 0.002,
          pulseActive: false,
          pulseTimer: 0,
          pulseInterval: 80 + Math.random() * 200,
        });
      }
    }

    function drawStars(t: number) {
      for (const s of stars) {
        const twinkle = 0.5 + 0.5 * Math.sin(t * s.twinkle + s.phase);
        const a = 0.3 + twinkle * 0.45;
        ctx!.beginPath();
        ctx!.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx!.fillStyle = rgba(STEEL, a);
        ctx!.fill();
      }
    }

    function drawPlanet(t: number) {
      const cx = px;
      const cy = py;
      const r = pradius;

      // Rim glow — layered radial gradient
      const rimGrad = ctx!.createRadialGradient(cx, cy, r * 0.7, cx, cy, r * 1.4);
      rimGrad.addColorStop(0, rgba(AZURE, 0));
      rimGrad.addColorStop(0.55, rgba(AZURE, 0.04));
      rimGrad.addColorStop(0.8, rgba(CYAN, 0.12));
      rimGrad.addColorStop(1, rgba(CYAN, 0));
      ctx!.beginPath();
      ctx!.arc(cx, cy, r * 1.4, 0, Math.PI * 2);
      ctx!.fillStyle = rimGrad;
      ctx!.fill();

      // Planet base — very dark fill with subtle atmosphere gradient
      const baseGrad = ctx!.createRadialGradient(cx - r * 0.22, cy - r * 0.18, r * 0.05, cx, cy, r);
      baseGrad.addColorStop(0, rgba(AZURE, 0.09));
      baseGrad.addColorStop(0.5, rgba({ r: 10, g: 20, b: 48 }, 0.75));
      baseGrad.addColorStop(1, rgba({ r: 5, g: 12, b: 36 }, 0.92));
      ctx!.save();
      ctx!.beginPath();
      ctx!.arc(cx, cy, r, 0, Math.PI * 2);
      ctx!.fillStyle = baseGrad;
      ctx!.fill();
      ctx!.restore();

      // Clip wireframe to circle
      ctx!.save();
      ctx!.beginPath();
      ctx!.arc(cx, cy, r - 0.5, 0, Math.PI * 2);
      ctx!.clip();

      // Latitude lines (horizontal ellipses, flattened)
      const latLines = 9;
      for (let i = 0; i <= latLines; i++) {
        const frac = i / latLines; // 0..1
        const lat = (frac - 0.5) * Math.PI; // -PI/2 .. PI/2
        const cosLat = Math.cos(lat);
        const sinLat = Math.sin(lat);
        const lx = r * cosLat;
        const ly = sinLat * r;
        if (Math.abs(ly) > r) continue;
        const ellipseW = lx;
        if (ellipseW < 1) continue;
        const alpha = i === Math.floor(latLines / 2) ? 0.18 : 0.09;
        ctx!.beginPath();
        ctx!.ellipse(cx, cy + ly, ellipseW, ellipseW * 0.15 + 1, 0, 0, Math.PI * 2);
        ctx!.strokeStyle = rgba(AZURE, alpha);
        ctx!.lineWidth = 0.7;
        ctx!.stroke();
      }

      // Longitude lines (rotating vertical ellipses)
      const lonLines = 10;
      const rotSpeed = 0.00018;
      for (let i = 0; i < lonLines; i++) {
        const baseAngle = (i / lonLines) * Math.PI;
        const angle = baseAngle + t * rotSpeed;
        const cosA = Math.cos(angle);
        // project onto screen: the ellipse width is |cos(angle)| * r
        const ellipseW = Math.abs(cosA) * r;
        if (ellipseW < 0.8) continue;
        const alpha = 0.07 + Math.abs(cosA) * 0.06;
        ctx!.beginPath();
        ctx!.ellipse(cx, cy, ellipseW, r, 0, 0, Math.PI * 2);
        ctx!.strokeStyle = rgba(CYAN, alpha);
        ctx!.lineWidth = 0.65;
        ctx!.stroke();
      }

      // Terminator: subtle dark half-circle on right side
      const termGrad = ctx!.createLinearGradient(cx - r, cy, cx + r, cy);
      termGrad.addColorStop(0, rgba({ r: 3, g: 6, b: 20 }, 0));
      termGrad.addColorStop(0.58, rgba({ r: 3, g: 6, b: 20 }, 0));
      termGrad.addColorStop(0.75, rgba({ r: 3, g: 6, b: 20 }, 0.38));
      termGrad.addColorStop(1, rgba({ r: 3, g: 6, b: 20 }, 0.65));
      ctx!.beginPath();
      ctx!.arc(cx, cy, r, 0, Math.PI * 2);
      ctx!.fillStyle = termGrad;
      ctx!.fill();

      ctx!.restore();

      // Outer rim circle stroke
      ctx!.beginPath();
      ctx!.arc(cx, cy, r, 0, Math.PI * 2);
      ctx!.strokeStyle = rgba(AZURE, 0.35);
      ctx!.lineWidth = 1.2;
      ctx!.stroke();

      // Subtle atmosphere halo
      ctx!.beginPath();
      ctx!.arc(cx, cy, r + 3, 0, Math.PI * 2);
      ctx!.strokeStyle = rgba(CYAN, 0.18);
      ctx!.lineWidth = 2.5;
      ctx!.stroke();
    }

    function orbitalPoint(ring: OrbitalRing, angle: number): { x: number; y: number } {
      // Tilted ellipse: rotate the y axis
      const rawX = Math.cos(angle) * ring.rx;
      const rawY = Math.sin(angle) * ring.ry;
      // Apply tilt transforms
      const x = px + rawX;
      const y = py + rawX * ring.tiltX + rawY * ring.tiltY;
      return { x, y };
    }

    function drawOrbitalRings() {
      for (const ring of orbitalRings) {
        // Draw the elliptical track
        ctx!.save();
        ctx!.beginPath();
        // Approximate the tilted ellipse with many points
        const steps = 120;
        for (let i = 0; i <= steps; i++) {
          const a = (i / steps) * Math.PI * 2;
          const pt = orbitalPoint(ring, a);
          if (i === 0) ctx!.moveTo(pt.x, pt.y);
          else ctx!.lineTo(pt.x, pt.y);
        }
        ctx!.closePath();
        ctx!.strokeStyle = rgba(ring.color, 0.12);
        ctx!.lineWidth = 0.8;
        ctx!.stroke();
        ctx!.restore();

        // Satellite dot + trail
        ring.angle += ring.speed;
        const dotPt = orbitalPoint(ring, ring.angle);
        ring.trail.push({ x: dotPt.x, y: dotPt.y });
        if (ring.trail.length > ring.trailLength) ring.trail.shift();

        // Draw trail
        for (let i = 0; i < ring.trail.length - 1; i++) {
          const alpha = (i / ring.trail.length) * 0.45;
          ctx!.beginPath();
          ctx!.moveTo(ring.trail[i].x, ring.trail[i].y);
          ctx!.lineTo(ring.trail[i + 1].x, ring.trail[i + 1].y);
          ctx!.strokeStyle = rgba(ring.color, alpha);
          ctx!.lineWidth = 1.2;
          ctx!.stroke();
        }

        // Satellite dot
        ctx!.beginPath();
        ctx!.arc(dotPt.x, dotPt.y, 2.2, 0, Math.PI * 2);
        ctx!.fillStyle = rgba(ring.color, 0.9);
        ctx!.fill();
        // Dot glow
        const dotGlow = ctx!.createRadialGradient(dotPt.x, dotPt.y, 0, dotPt.x, dotPt.y, 6);
        dotGlow.addColorStop(0, rgba(ring.color, 0.4));
        dotGlow.addColorStop(1, rgba(ring.color, 0));
        ctx!.beginPath();
        ctx!.arc(dotPt.x, dotPt.y, 6, 0, Math.PI * 2);
        ctx!.fillStyle = dotGlow;
        ctx!.fill();
      }
    }

    function bezierPoint(
      t: number,
      sx: number,
      sy: number,
      cx2: number,
      cy2: number,
      ex: number,
      ey: number
    ): { x: number; y: number } {
      const mt = 1 - t;
      return {
        x: mt * mt * sx + 2 * mt * t * cx2 + t * t * ex,
        y: mt * mt * sy + 2 * mt * t * cy2 + t * t * ey,
      };
    }

    function drawInfraArcs(dt: number) {
      for (const arc of infraArcs) {
        // Draw static arc
        ctx!.beginPath();
        ctx!.moveTo(arc.sx, arc.sy);
        ctx!.quadraticCurveTo(arc.cx, arc.cy, arc.ex, arc.ey);
        ctx!.strokeStyle = rgba(arc.color, 0.12);
        ctx!.lineWidth = 0.9;
        ctx!.stroke();

        // Endpoint dots
        ctx!.beginPath();
        ctx!.arc(arc.sx, arc.sy, 1.5, 0, Math.PI * 2);
        ctx!.fillStyle = rgba(arc.color, 0.4);
        ctx!.fill();
        ctx!.beginPath();
        ctx!.arc(arc.ex, arc.ey, 1.5, 0, Math.PI * 2);
        ctx!.fillStyle = rgba(arc.color, 0.4);
        ctx!.fill();

        // Pulse management
        arc.pulseTimer += dt;
        if (!arc.pulseActive && arc.pulseTimer > arc.pulseInterval) {
          arc.pulseActive = true;
          arc.pulseT = 0;
          arc.pulseTimer = 0;
          arc.pulseInterval = 90 + Math.random() * 220;
        }

        if (arc.pulseActive) {
          arc.pulseT += arc.pulseSpeed * dt;
          if (arc.pulseT >= 1) {
            arc.pulseActive = false;
            arc.pulseT = 0;
          } else {
            const pt = bezierPoint(arc.pulseT, arc.sx, arc.sy, arc.cx, arc.cy, arc.ex, arc.ey);
            // Pulse glow
            const pg = ctx!.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, 8);
            const isAmber = arc.color === AMBER;
            pg.addColorStop(0, rgba(arc.color, isAmber ? 0.85 : 0.75));
            pg.addColorStop(0.4, rgba(arc.color, 0.3));
            pg.addColorStop(1, rgba(arc.color, 0));
            ctx!.beginPath();
            ctx!.arc(pt.x, pt.y, 8, 0, Math.PI * 2);
            ctx!.fillStyle = pg;
            ctx!.fill();

            ctx!.beginPath();
            ctx!.arc(pt.x, pt.y, 2, 0, Math.PI * 2);
            ctx!.fillStyle = rgba(arc.color, 0.95);
            ctx!.fill();
          }
        }
      }
    }

    function drawParticles(dt: number) {
      for (const p of particles) {
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > p.maxTrail) p.trail.shift();

        p.x += p.vx * dt;
        p.y += p.vy * dt;

        // Wrap
        if (p.x < -10) p.x = W + 10;
        if (p.x > W + 10) p.x = -10;
        if (p.y < -10) p.y = H + 10;
        if (p.y > H + 10) p.y = -10;

        // Draw trail
        for (let i = 0; i < p.trail.length - 1; i++) {
          const a = (i / p.trail.length) * p.alpha * 0.5;
          ctx!.beginPath();
          ctx!.moveTo(p.trail[i].x, p.trail[i].y);
          ctx!.lineTo(p.trail[i + 1].x, p.trail[i + 1].y);
          ctx!.strokeStyle = rgba(p.color, a);
          ctx!.lineWidth = 0.8;
          ctx!.stroke();
        }

        // Particle dot
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, 1.1, 0, Math.PI * 2);
        ctx!.fillStyle = rgba(p.color, p.alpha);
        ctx!.fill();
      }
    }

    let lastT = 0;
    function frame(t: number) {
      const dt = Math.min(t - lastT, 50); // cap at 50ms
      lastT = t;

      ctx!.clearRect(0, 0, W, H);

      drawStars(t);
      drawParticles(dt);
      drawInfraArcs(dt);
      drawOrbitalRings();
      drawPlanet(t);

      raf = requestAnimationFrame(frame);
    }

    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="h-full w-full" />;
}
