import React, { useEffect, useState } from "react";
import { Plane } from "lucide-react";
import {
  motion,
  AnimatePresence,
  animate,
  useMotionValue,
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
    status: "LANDED",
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
    status: "LANDED",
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
    status: "IN-FLIGHT",
  },
  {
    id: "leg-4",
    year: "2026",
    title: "Automation Analyst @ RBC",
    desc: "Automation Analyst on the Global Security, Identity & Access Management team at Tech@RBC.",
    gate: "D4",
    origin: "AI",
    dest: "RBC",
    cx: 0,
    cy: 0,
    status: "IN-FLIGHT",
  },
];

// Waypoints: the origin plus each leg's destination, placed on the terrain.
const stops = [
  { code: nodes[0].origin, x: 110, y: 410 },
  { code: nodes[0].dest, x: 300, y: 260 },
  { code: nodes[1].dest, x: 500, y: 360 },
  { code: nodes[2].dest, x: 680, y: 190 },
  { code: nodes[3].dest, x: 860, y: 300 },
];

// Topographic hills: [cx, cy, rx, ry, rotation, rings, seed]
const hills: [number, number, number, number, number, number, number][] = [
  [250, 170, 230, 140, -12, 7, 1],
  [720, 110, 170, 110, 18, 6, 2],
  [720, 430, 220, 120, -20, 6, 3],
  [80, 480, 160, 100, 10, 5, 4],
  [470, 470, 120, 70, 5, 4, 5],
  [960, 250, 130, 160, -30, 5, 6],
  [470, 40, 120, 60, 0, 4, 7],
  [40, 230, 90, 120, 15, 4, 8],
];

// One wobbly closed contour; sine harmonics keep it organic but deterministic.
function contour(cx: number, cy: number, rx: number, ry: number, rot: number, f: number, seed: number) {
  const pts: string[] = [];
  const r0 = (rot * Math.PI) / 180;
  for (let i = 0; i < 64; i++) {
    const t = (i / 64) * Math.PI * 2;
    const w = 1 + 0.09 * Math.sin(3 * t + seed) + 0.05 * Math.sin(5 * t + seed * 2.3 + f * 4);
    const x = Math.cos(t) * rx * f * w, y = Math.sin(t) * ry * f * w;
    pts.push(`${(cx + x * Math.cos(r0) - y * Math.sin(r0)).toFixed(1)},${(cy + x * Math.sin(r0) + y * Math.cos(r0)).toFixed(1)}`);
  }
  return `M${pts.join("L")}Z`;
}

// Precomputed once; peaks drift slightly off-centre like real terrain.
const terrain = hills.flatMap(([cx, cy, rx, ry, rot, rings, seed]) =>
  Array.from({ length: rings - 1 }, (_, k) => ({
    d: contour(cx + k * 5, cy + k * 3, rx, ry, rot, 1 - k / (rings + 0.5), seed),
    o: 0.05 + (k / rings) * 0.05,
  })),
);

const MONO_CHAR = 11.9; // advance of 16px JetBrains Mono at 0.14em tracking, in viewBox units

export function InteractiveMap() {
  const [activeNodeIndex, setActiveNodeIndex] = useState(0);
  const activeNode = nodes[activeNodeIndex];
  const progress = useMotionValue(0);
  const routeLeft = useTransform(progress, (p) => `${p * 100}%`);
  const lockAt = stops[activeNodeIndex + 1];

  useEffect(() => {
    progress.set(0);
    const controls = animate(progress, 1, { duration: 0.8, ease: "easeOut" });
    return () => controls.stop();
  }, [activeNodeIndex]);

  const select = (i: number) => setActiveNodeIndex(Math.max(0, Math.min(nodes.length - 1, i)));

  return (
    <div className="w-full flex flex-col md:flex-row relative overflow-hidden">
      {/* Map Area */}
      <div className="flex-1 relative aspect-4/3 md:aspect-2/1 overflow-hidden">
        <svg viewBox="0 0 1000 500" className="w-full h-full absolute inset-0" role="group" aria-label="Journey map">
          {/* Grid */}
          <g stroke="rgba(255,255,255,0.035)" strokeWidth="1">
            {[100, 200, 300, 400].map((y) => <line key={`h${y}`} x1="0" x2="1000" y1={y} y2={y} />)}
            {[200, 400, 600, 800].map((x) => <line key={`v${x}`} y1="0" y2="500" x1={x} x2={x} />)}
          </g>

          {/* Terrain contours */}
          <g fill="none" strokeWidth="1">
            {terrain.map((c, i) => (
              <path key={i} d={c.d} stroke={`rgba(255,255,255,${c.o.toFixed(3)})`} />
            ))}
          </g>

          {/* Route: flown legs solid, the rest dotted */}
          {nodes.map((n, i) => {
            const a = stops[i], b = stops[i + 1];
            const flown = i <= activeNodeIndex;
            return (
              <g key={n.id} className="cursor-pointer" onClick={() => select(i)}>
                <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="transparent" strokeWidth="24" />
                <line
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  strokeLinecap="round"
                  className="transition-all duration-500"
                  stroke={flown ? "rgba(255,255,255,0.55)" : "rgba(255,255,255,0.25)"}
                  strokeWidth={flown ? 1.5 : 1.5}
                  strokeDasharray={flown ? undefined : "2 7"}
                />
              </g>
            );
          })}

          {/* Waypoints */}
          {stops.map((stop, i) => {
            const leg = Math.max(0, i - 1); // a waypoint selects the leg that ends there
            const isDest = i === activeNodeIndex + 1;
            const visited = i <= activeNodeIndex;
            const label = `${stop.code} · ${i === 0 ? "ORIGIN" : nodes[i - 1].year}`;
            const w = label.length * MONO_CHAR + 24;
            const tagX = stop.x + 38 + w > 980 ? stop.x - 38 - w : stop.x + 38;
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
                {/* Large hit area: the SVG scales down to ~1/3 on phones. */}
                <circle cx={stop.x} cy={stop.y} r={48} fill="transparent" />
                <circle
                  cx={stop.x}
                  cy={stop.y}
                  r={11}
                  fill="none"
                  strokeWidth="1"
                  className={cn("transition-colors duration-500", isDest ? "stroke-primary/60" : visited ? "stroke-white/40" : "stroke-white/25")}
                />
                <circle
                  cx={stop.x}
                  cy={stop.y}
                  r={5}
                  className={cn(
                    "transition-colors duration-500 group-focus-visible/node:fill-white",
                    isDest ? "fill-primary" : visited ? "fill-zinc-200" : "fill-zinc-500 group-hover/node:fill-zinc-300",
                  )}
                />
                {/* Track tag */}
                <g className="hidden md:block">
                  <rect
                    x={tagX}
                    y={stop.y - 15}
                    width={w}
                    height={30}
                    rx={4}
                    className={cn(
                      "transition-colors duration-500",
                      isDest ? "fill-primary" : "fill-[#0a0a0a] stroke-white/15 group-hover/node:stroke-white/30",
                    )}
                  />
                  <text
                    x={tagX + 12}
                    y={stop.y + 5}
                    className={cn(
                      "font-mono text-[16px] tracking-[0.14em] uppercase transition-colors duration-500",
                      isDest ? "fill-black" : visited ? "fill-zinc-200" : "fill-zinc-400",
                    )}>
                    {label}
                  </text>
                </g>
                {isDest && (
                  <g
                    className="md:hidden pointer-events-none"
                    transform={`translate(${stop.x} ${stop.y}) scale(2.4)`}>
                    {(() => {
                      const mw = stop.code.length * MONO_CHAR + 24;
                      const mx = stop.x + (16 + mw) * 2.4 > 980 ? -16 - mw : 16;
                      return (
                        <>
                          <rect x={mx} y={-15} width={mw} height={30} rx={4} className="fill-primary" />
                          <text x={mx + 12} y={5} className="fill-black font-mono text-[16px] tracking-[0.14em] uppercase">
                            {stop.code}
                          </text>
                        </>
                      );
                    })()}
                  </g>
                )}
              </g>
            );
          })}

          {/* Radar lock: brackets glide to the selected waypoint */}
          <motion.g
            className="pointer-events-none"
            aria-hidden="true"
            initial={false}
            animate={{ x: lockAt.x, y: lockAt.y }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}>
            <path
              d="M-28 -18V-28H-18M18 -28H28V-18M28 18V28H18M-18 28H-28V18"
              fill="none"
              stroke="#facc15"
              strokeWidth="2"
            />
            <g className="hidden md:block">
              <rect x={-28} y={-58} width={56} height={22} fill="#facc15" />
              <text x={0} y={-42} textAnchor="middle" className="fill-black font-mono text-[16px] tracking-[0.14em]">
                LOCK
              </text>
            </g>
          </motion.g>
        </svg>
      </div>

      {/* Details Panel (Avionics style) */}
      <div className="w-full md:w-80 flex flex-col relative z-10 border-t md:border-t-0 md:border-l border-white/10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeNodeIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col h-full p-6">
            <div className="flex justify-between items-center mb-6">
              <div className="flex flex-col">
                <span className="text-xs font-mono text-zinc-400 tracking-[0.14em] uppercase mb-1">Nav log</span>
                <span className="text-4xl font-display text-white">
                  {activeNode.year}
                </span>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-xs font-mono text-zinc-400 tracking-[0.14em] uppercase mb-1">En route</span>
                <span className="bg-primary/10 border border-primary/20 px-2.5 py-1 rounded-sm text-primary font-mono text-xs">
                  GATE {activeNode.gate}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4 mb-8 bg-black/40 p-4 rounded-sm border border-white/5 relative overflow-hidden">
              <div className="flex flex-col">
                <span className="text-xs font-mono text-zinc-400">FROM</span>
                <span className="text-sm font-mono text-zinc-300">{activeNode.origin}</span>
              </div>
              <div className="flex-1 relative h-4 flex items-center">
                <div className="w-full h-px bg-zinc-700" />
                <motion.div className="absolute left-0 h-px w-full bg-white/60 origin-left" style={{ scaleX: progress }} />
                <motion.div className="absolute -translate-x-1/2" style={{ left: routeLeft }}>
                  <Plane className="w-3 h-3 text-white rotate-45" />
                </motion.div>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-xs font-mono text-zinc-400">TO</span>
                <span className="text-sm font-mono text-white">{activeNode.dest}</span>
              </div>
            </div>

            <div className="flex flex-col gap-3 flex-1">
              <h3 className="text-xl font-medium tracking-tight text-white leading-tight">{activeNode.title}</h3>
              <p className="text-zinc-300 text-sm leading-relaxed">{activeNode.desc}</p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-xs font-mono text-zinc-400 tracking-[0.14em] mb-1">STATUS</span>
                <span
                  className={cn(
                    "font-mono text-xs tracking-[0.14em]",
                    activeNode.status === "LANDED" ? "text-green-400" : "text-sky-400",
                  )}>
                  {activeNode.status}
                </span>
              </div>
              <div className="flex">
                {nodes.map((n, i) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => select(i)}
                    aria-label={`Leg ${i + 1}: ${n.title}`}
                    aria-current={i === activeNodeIndex}
                    className="group/leg h-8 px-1.5 flex items-center">
                    <span
                      className={cn(
                        "h-1.5 rounded-full transition-all duration-300",
                        i === activeNodeIndex ? "w-5 bg-white" : "w-1.5 bg-white/20 group-hover/leg:bg-white/40",
                      )}
                    />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
