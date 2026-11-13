import React, { useEffect, useRef, useState } from "react";
import { Plane, Zap } from "lucide-react";
import {
  motion,
  AnimatePresence,
  animate,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { cn } from "../../utils";

interface Node {
  id: string;
  year: string;
  title: string;
  desc: string;
  gate: string;
  origin: string;
  dest: string;
  cx: number;
  cy: number;
  status: string;
}

const nodes: Node[] = [
  {
    id: "leg-1",
    year: "2024",
    title: "Undergrad @ UBC",
    desc: "Started Computer Science journey. Focused on core data structures and software engineering principles.",
    gate: "D1",
    origin: "INIT",
    dest: "CPSC 110",
    cx: 150,
    cy: 280,
    status: "ARCHIVED",
  },
  {
    id: "leg-2",
    year: "2025",
    title: "Full-Stack Eng",
    desc: "Shipped first major project. Learned React, Node, and how to survive merge conflicts at hackathons.",
    gate: "D2",
    origin: "CPSC 110",
    dest: "DEV",
    cx: 500,
    cy: 120,
    status: "ARCHIVED",
  },
  {
    id: "leg-3",
    year: "2026",
    title: "AI & Data",
    desc: "Diving into Machine Learning and advanced systems. Cruising altitude achieved.",
    gate: "D3",
    origin: "DEV",
    dest: "AI",
    cx: 850,
    cy: 220,
    status: "ACTIVE",
  },
];

// Airports: the origin plus each leg's destination. Climbs left→right like a career.
const stops = [
  { code: nodes[0].origin, x: 120, y: 390 },
  { code: nodes[0].dest, x: 380, y: 320 },
  { code: nodes[1].dest, x: 640, y: 230 },
  { code: nodes[2].dest, x: 880, y: 130 },
];

// Great-circle style arc: quadratic curve bowed "north" of the straight line.
function arc(a: { x: number; y: number }, b: { x: number; y: number }) {
  const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy), bow = len * 0.22;
  const cx = (a.x + b.x) / 2 + (dy / len) * bow;
  const cy = (a.y + b.y) / 2 - (dx / len) * bow;
  return `M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}`;
}
const legPaths = nodes.map((_, i) => arc(stops[i], stops[i + 1]));

export function InteractiveMap() {
  const [activeNodeIndex, setActiveNodeIndex] = useState(0);
  const activeNode = nodes[activeNodeIndex];
  const reduceMotion = useReducedMotion();
  const progress = useMotionValue(0);
  const legRefs = useRef<(SVGPathElement | null)[]>([]);
  const planeRef = useRef<SVGGElement>(null);
  const routeLeft = useTransform(progress, (p) => `${p * 100}%`);

  // Place the plane on the active leg at progress p, nose along the tangent.
  const place = (p: number) => {
    const path = legRefs.current[activeNodeIndex];
    if (!path || !planeRef.current) return;
    const len = path.getTotalLength();
    const a = path.getPointAtLength(Math.max(0, p * len - 1));
    const b = path.getPointAtLength(Math.min(len, p * len + 1));
    const pt = path.getPointAtLength(p * len);
    const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
    planeRef.current.setAttribute("transform", `translate(${pt.x} ${pt.y}) rotate(${angle})`);
  };
  useMotionValueEvent(progress, "change", place);

  // Every leg change = a fresh takeoff from that leg's origin.
  useEffect(() => {
    progress.set(0);
    place(0);
    const controls = animate(progress, 1, { duration: reduceMotion ? 0 : 1.8, ease: [0.45, 0, 0.25, 1] });
    return () => controls.stop();
  }, [activeNodeIndex]);

  const select = (i: number) => setActiveNodeIndex(Math.max(0, Math.min(nodes.length - 1, i)));

  return (
    <div className="w-full flex flex-col md:flex-row gap-8 bg-[#050505] border border-white/10 rounded-3xl p-6 relative overflow-hidden shadow-xl group transform-gpu backface-hidden">
      {/* Map Area */}
      <div className="flex-1 relative aspect-4/3 md:aspect-2/1 border border-white/5 bg-black/40 rounded-2xl overflow-hidden">
        <svg viewBox="0 0 1000 500" className="w-full h-full absolute inset-0" role="group" aria-label="Flight path">
          {/* Graticule */}
          <g stroke="rgba(255,255,255,0.04)" strokeWidth="1">
            {[100, 200, 300, 400].map((y) => <line key={`h${y}`} x1="0" x2="1000" y1={y} y2={y} />)}
            {[200, 400, 600, 800].map((x) => <line key={`v${x}`} y1="0" y2="500" x1={x} x2={x} />)}
          </g>

          {/* Legs */}
          {legPaths.map((d, i) => {
            const done = i < activeNodeIndex;
            const current = i === activeNodeIndex;
            return (
              <g key={d} className="cursor-pointer" onClick={() => select(i)}>
                <path d={d} fill="none" stroke="transparent" strokeWidth="24" />
                <path
                  ref={(el) => (legRefs.current[i] = el)}
                  d={d}
                  fill="none"
                  strokeLinecap="round"
                  className="transition-all duration-500"
                  stroke={done ? "rgba(250,204,21,0.45)" : "rgba(255,255,255,0.14)"}
                  strokeWidth={done ? 2 : 1.5}
                  strokeDasharray={done ? undefined : "4 8"}
                />
                {current && (
                  <motion.path
                    d={d}
                    fill="none"
                    stroke="#facc15"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    style={{ pathLength: progress }}
                  />
                )}
              </g>
            );
          })}

          {/* Airports */}
          {stops.map((stop, i) => {
            const leg = Math.max(0, i - 1); // clicking an airport flies the leg that lands there
            const isDest = i === activeNodeIndex + 1;
            const visited = i <= activeNodeIndex;
            return (
              <g
                key={stop.code}
                role="button"
                tabIndex={0}
                aria-label={`${stop.code}${i > 0 ? `, ${nodes[i - 1].year}` : ""}`}
                aria-pressed={isDest}
                className="cursor-pointer outline-none group/node"
                onClick={() => select(leg)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(leg); }
                  if (e.key === "ArrowRight") select(activeNodeIndex + 1);
                  if (e.key === "ArrowLeft") select(activeNodeIndex - 1);
                }}>
                <circle cx={stop.x} cy={stop.y} r={28} fill="transparent" />
                {isDest && (
                  <circle cx={stop.x} cy={stop.y} r={9} fill="none" stroke="#facc15" strokeWidth="1.5" className="animate-ping origin-center [transform-box:fill-box]" />
                )}
                <circle
                  cx={stop.x}
                  cy={stop.y}
                  r={isDest ? 8 : 6}
                  fill={isDest ? "#facc15" : "#0a0a0a"}
                  strokeWidth="2"
                  className={cn(
                    "transition-all duration-500 group-focus-visible/node:stroke-white",
                    isDest || visited ? "stroke-primary" : "stroke-zinc-600 group-hover/node:stroke-zinc-400",
                  )}
                />
                <circle cx={stop.x} cy={stop.y} r={2} className={isDest ? "fill-black" : visited ? "fill-primary" : "fill-zinc-600"} />
                <text
                  x={stop.x}
                  y={stop.y + 30}
                  textAnchor="middle"
                  className={cn(
                    "font-mono text-[13px] font-bold tracking-[0.15em] uppercase transition-colors duration-500",
                    isDest ? "fill-primary" : visited ? "fill-zinc-300" : "fill-zinc-600 group-hover/node:fill-zinc-400",
                  )}>
                  {stop.code}
                </text>
                <text x={stop.x} y={stop.y + 46} textAnchor="middle" className="font-mono text-[10px] tracking-widest fill-zinc-600">
                  {i === 0 ? "ORIGIN" : nodes[i - 1].year}
                </text>
              </g>
            );
          })}

          {/* Aircraft */}
          <g ref={planeRef} className="pointer-events-none">
            {/* Airliner silhouette, nose on +x so rotate() = heading */}
            <path
              transform="scale(1.1)"
              d="M18 0C18-1.6 16.5-2.6 14-2.6H4L-5-17H-9L-4-2.6H-12L-16.5-8H-19L-16.5-1.2Q-17.5 0-16.5 1.2L-19 8H-16.5L-12 2.6H-4L-9 17H-5L4 2.6H14C16.5 2.6 18 1.6 18 0Z"
              fill="#fff"
              stroke="#050505"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      </div>

      {/* Details Panel (Avionics style) */}
      <div className="w-full md:w-80 flex flex-col relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeNodeIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col h-full bg-black/55 border border-white/10 p-6 rounded-2xl">
            <div className="flex justify-between items-center mb-6">
              <div className="flex flex-col">
                <span className="text-[9px] font-mono text-zinc-500 tracking-[0.3em] uppercase mb-1">NAV LOG</span>
                <span className="text-3xl font-mono font-bold text-primary">
                  {activeNode.year}
                </span>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-[9px] font-mono text-zinc-500 tracking-widest mb-1 italic">EN ROUTE</span>
                <div className="bg-primary/10 border border-primary/20 px-2.5 py-1 rounded-sm flex items-center gap-2">
                  <Zap className="w-3 h-3 text-primary" />
                  <span className="text-primary font-mono text-[10px] font-bold">GTE {activeNode.gate}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 mb-8 bg-black/40 p-4 rounded-xl border border-white/5 relative overflow-hidden group/route">
              <div className="flex flex-col">
                <span className="text-[8px] font-mono text-zinc-600">FROM</span>
                <span className="text-xs font-mono font-bold text-zinc-400">{activeNode.origin}</span>
              </div>
              <div className="flex-1 relative h-4 flex items-center">
                <div className="w-full h-px bg-zinc-800" />
                <motion.div className="absolute left-0 h-px w-full bg-primary/60 origin-left" style={{ scaleX: progress }} />
                <motion.div className="absolute -translate-x-1/2" style={{ left: routeLeft }}>
                  <Plane className="w-3 h-3 text-primary rotate-45" />
                </motion.div>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-[8px] font-mono text-zinc-600">TO</span>
                <span className="text-xs font-mono font-bold text-white">{activeNode.dest}</span>
              </div>
            </div>

            <div className="flex flex-col gap-3 flex-1">
              <h3 className="text-lg font-mono font-bold text-white tracking-widest leading-tight uppercase">
                {activeNode.title}
              </h3>
              <p className="text-zinc-400 font-mono text-xs leading-relaxed">{activeNode.desc}</p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-[8px] font-mono text-zinc-500 mb-1">AUTOPILOT</span>
                <span
                  className={cn(
                    "font-mono text-[9px] font-bold tracking-[0.2em]",
                    activeNode.status === "ACTIVE" ? "text-green-500" : "text-zinc-600",
                  )}>
                  {activeNode.status}
                </span>
              </div>
              <div className="flex gap-1.5">
                {nodes.map((n, i) => (
                  <button
                    key={n.id}
                    onClick={() => select(i)}
                    aria-label={`Leg ${i + 1}: ${n.title}`}
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-300",
                      i === activeNodeIndex ? "w-5 bg-primary" : "w-1.5 bg-white/15 hover:bg-white/30",
                    )}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
