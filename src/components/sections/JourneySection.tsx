import React from "react";
import { motion } from "framer-motion";
import { InteractiveMap } from "../ui/InteractiveMap";
import { cn } from "../../utils";
import projects from "../../data/projects.json";

// Flight phase doubles as a skill level: one yellow scale instead of a colour per phase.
const phaseLevel: Record<string, number> = { TAXIING: 1, CLIMBING: 2, CRUISING: 3 };

const skills = {
  LANGUAGES: [
    { name: "Java", status: "CRUISING" },
    { name: "TypeScript", status: "CLIMBING" },
    { name: "JavaScript", status: "CLIMBING" },
    { name: "Python", status: "CLIMBING" },
    { name: "R", status: "CLIMBING" },
    { name: "HTML/CSS", status: "CRUISING" },
  ],
  FRAMEWORKS: [
    { name: "React", status: "CLIMBING" },
    { name: "Tailwind CSS", status: "CLIMBING" },
    { name: "Node.js", status: "CLIMBING" },
    { name: "Astro", status: "TAXIING" },
    { name: "ThreeJS", status: "TAXIING" },
  ],
  "TOOLS & OTHER": [
    { name: "Git", status: "CLIMBING" },
    { name: "scikit-learn", status: "CLIMBING" },
    { name: "Jupyter", status: "CLIMBING" },
    { name: "Figma", status: "CLIMBING" },
    { name: "VS Code", status: "CRUISING" },
  ],
};

const pad = (n: number) => String(n).padStart(2, "0");
const stats = [
  { label: "Projects", value: pad(projects.length) },
  { label: "Prizes won", value: pad(projects.reduce((n, p) => n + (p.awards?.length ?? 0), 0)) },
  { label: "Tools on board", value: pad(Object.values(skills).flat().length) },
  { label: "Home base", value: "YVR" },
];

export function JourneySection() {
  const itemVars = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-5 md:px-8 py-28">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        transition={{ staggerChildren: 0.15 }}
        className="flex flex-col gap-12">
        <div data-scroll-anchor className="flex flex-col gap-2">
          <span className="text-zinc-400 font-mono text-xs tracking-[0.14em] uppercase">GATE B2 / JOURNEY</span>
          <h2 className="text-4xl md:text-6xl font-medium tracking-[-0.04em] leading-[1.05] text-white text-balance">
            Flight Deck
            <span className="block mt-2 text-2xl md:text-4xl tracking-[-0.03em] text-white/40">How I got here.</span>
          </h2>
        </div>

        {/* One instrument panel; gap-px over a hairline background draws the dividers. */}
        <motion.div
          variants={itemVars}
          className="grid grid-cols-[minmax(0,1fr)] gap-px bg-white/10 border border-white/10 rounded-sm overflow-hidden">
          <div className="bg-[#050505] px-5 md:px-6 h-11 flex items-center justify-between gap-4 font-mono text-xs uppercase tracking-[0.14em]">
            <div className="flex items-center gap-4 min-w-0">
              <span aria-hidden="true" className="flex gap-1.5">
                {[0, 1, 2].map((d) => <span key={d} className="w-2 h-2 rounded-full bg-white/15" />)}
              </span>
              <span className="text-zinc-300 truncate">Flight deck · VT2026 · Sector YVR</span>
            </div>
            <span className="flex items-center gap-2 text-primary shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              Live
            </span>
          </div>

          <dl className="grid grid-cols-2 md:grid-cols-4 gap-px">
            {stats.map((s) => (
              <div key={s.label} className="bg-[#050505] px-5 py-5 md:px-6 flex flex-col gap-2">
                <dt className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">{s.label}</dt>
                <dd className="font-display text-4xl md:text-5xl text-white">{s.value}</dd>
              </div>
            ))}
          </dl>

          <div className="bg-[#050505]">
            <InteractiveMap />
          </div>

          <div className="bg-[#050505] flex flex-col">
            <div className="px-5 md:px-6 py-3 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-1 md:gap-4">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">In-flight equipment</span>
              <span className="font-mono text-xs text-zinc-500">
                Taxiing: learning · Climbing: build with it often · Cruising: comfortable
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3">
              {Object.entries(skills).map(([category, items], i) => (
                <div
                  key={category}
                  className={cn(
                    "px-5 pb-5 pt-5 md:px-6 flex flex-col gap-1",
                    i > 0 && "border-t md:border-t-0 md:border-l border-white/10",
                  )}>
                  <span className="text-primary font-mono text-xs tracking-[0.14em]">{category}</span>
                  <ul>
                    {items.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-center justify-between gap-4 py-2 border-b border-white/5 last:border-b-0">
                        <span className="text-sm text-zinc-200">{item.name}</span>
                        <span className="flex items-center gap-3">
                          <span className="font-mono text-xs text-zinc-500">{item.status}</span>
                          <span aria-hidden="true" className="flex gap-0.5">
                            {[1, 2, 3].map((n) => (
                              <span
                                key={n}
                                className={cn(
                                  "w-3 h-1 rounded-[1px]",
                                  n <= phaseLevel[item.status] ? "bg-primary" : "bg-white/10",
                                )}
                              />
                            ))}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
