import React from "react";
import { motion } from "framer-motion";
import { InteractiveMap } from "../ui/InteractiveMap";
import { cn } from "../../utils";
import { deckCell, deckPanel } from "../ui/Deck";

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

export function JourneySection() {
  const itemVars = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-5 md:px-8">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        transition={{ staggerChildren: 0.15 }}
        className="flex flex-col gap-8 md:gap-12">
        <div data-scroll-anchor className="flex flex-col gap-2">
          <span className="text-zinc-400 font-mono text-xs tracking-[0.14em] uppercase">GATE B2 / JOURNEY</span>
          <h2 className="text-4xl md:text-6xl font-medium tracking-[-0.04em] leading-[1.05] text-white text-balance">
            Flight Deck
            <span className="block mt-3 text-xl md:text-2xl font-normal tracking-[-0.02em] leading-snug text-zinc-400">How I got here.</span>
          </h2>
        </div>

        <motion.div
          variants={itemVars}
          className={deckPanel}>
          <div className={`${deckCell} px-5 md:px-6 h-11 flex items-center gap-4`}>
            <span aria-hidden="true" className="flex gap-1.5">
              <span className="w-2 h-2 rounded-full bg-white/15" />
              <span className="w-2 h-2 rounded-full bg-white/15" />
              <span className="w-2 h-2 rounded-full bg-white/15" />
            </span>
          </div>

          <div className="bg-[#050505]">
            <InteractiveMap />
          </div>

          <div className="bg-[#050505] flex flex-col">
            <div className="px-5 md:px-6 py-3 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-1 md:gap-4">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">Skills</span>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3">
              {Object.entries(skills).map(([category, items], i) => (
                <div
                  key={category}
                  className={cn(
                    "px-5 pb-5 pt-5 md:px-6 flex flex-col gap-1",
                    i > 0 && "border-t lg:border-t-0 lg:border-l border-white/10",
                  )}>
                  <span className="text-zinc-300 font-mono text-xs tracking-[0.14em]">{category}</span>
                  <ul>
                    {items.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-center justify-between gap-4 py-2 border-b border-white/5 last:border-b-0">
                        <span className="text-sm text-zinc-200">{item.name}</span>
                        <span className="flex items-center gap-3">
                          <span className="font-mono text-xs text-zinc-400">{item.status}</span>
                          <span aria-hidden="true" className="flex gap-0.5">
                            {[1, 2, 3].map((n) => (
                              <span
                                key={n}
                                className={cn(
                                  "w-3 h-1 rounded-[1px]",
                                  n <= phaseLevel[item.status] ? "bg-zinc-200" : "bg-white/10",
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
