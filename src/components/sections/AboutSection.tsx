import React from "react";
import { Plane } from "lucide-react";
import { motion } from "framer-motion";

export function AboutSection() {
  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVars = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-5 md:px-8 py-28 flex flex-col gap-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        data-scroll-anchor
        className="flex flex-col gap-2">
        <span className="text-zinc-400 font-mono text-xs tracking-[0.14em] uppercase">GATE A1 / ABOUT</span>
        <h2 className="text-4xl md:text-6xl font-medium tracking-[-0.04em] leading-[1.05] text-white text-balance mb-4">
            Flight Profile
            <span className="block mt-2 text-2xl md:text-4xl tracking-[-0.03em] text-white/40">Who's on board.</span>
          </h2>
      </motion.div>

      <motion.div
        variants={containerVars}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="flex flex-col gap-8">
        <motion.div
          variants={itemVars}
          className="w-full bg-[#050505] border border-white/10 rounded-sm flex flex-col p-5 md:p-8 relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-center justify-between mb-8 relative z-10 gap-8 md:gap-0">
            <div className="flex flex-col text-center md:text-left">
              <span className="text-5xl md:text-7xl font-display tracking-wider text-white">
                YVR
              </span>
              <span className="text-zinc-400 font-mono text-xs mt-2 uppercase tracking-[0.14em]">Origin</span>
            </div>

            <div className="flex-1 w-full md:w-auto md:mx-12 flex items-center relative gap-4">
              <div className="flex-1 border-t border-dashed border-zinc-700" />
              <div className="bg-primary/10 p-3 rounded-full border border-primary/20">
                <Plane className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1 border-t border-dashed border-zinc-700" />
            </div>

            <div className="flex flex-col text-center md:text-right md:pr-8 md:border-r border-white/10">
              <span className="text-5xl md:text-7xl font-display tracking-wider text-white">
                DEV
              </span>
              <span className="text-zinc-400 font-mono text-xs mt-2 uppercase tracking-[0.14em]">Destination</span>
            </div>

            <div className="flex flex-col items-center justify-center md:pl-8 relative">
              <span className="text-zinc-400 font-mono text-xs uppercase mb-2 tracking-[0.14em]">Gate</span>
              <div className="px-4 py-2 bg-primary/10 border border-primary/20 rounded-sm">
                <span className="text-primary text-3xl md:text-4xl font-display">
                  A1
                </span>
              </div>
              <div className="flex items-center gap-2 mt-3">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                <span className="text-green-500 font-mono text-xs uppercase tracking-[0.14em]">
                  Boarding
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 relative z-10 bg-black/40 p-4 md:p-6 rounded-sm border border-white/10">
            <div className="flex flex-col gap-1.5">
              <span className="text-zinc-400 font-mono text-xs tracking-[0.14em] uppercase">Passenger</span>
              <span className="font-mono text-sm text-white">THAI, VICTOR</span>
            </div>
            <div className="flex flex-col gap-1.5 border-none md:border-solid md:border-l border-white/10 md:pl-8">
              <span className="text-zinc-400 font-mono text-xs tracking-[0.14em] uppercase">Date</span>
              <span className="font-mono text-sm text-white">2024-PRESENT</span>
            </div>
            <div className="flex flex-col gap-1.5 border-none md:border-solid md:border-l border-white/10 md:pl-8 mt-4 md:mt-0">
              <span className="text-zinc-400 font-mono text-xs tracking-[0.14em] uppercase">Flight</span>
              <span className="font-mono text-sm text-white">VT2026</span>
            </div>
            <div className="flex flex-col gap-1.5 border-none md:border-solid md:border-l border-white/10 md:pl-8 mt-4 md:mt-0">
              <span className="text-zinc-400 font-mono text-xs tracking-[0.14em] uppercase">Seat</span>
              <span className="font-mono text-sm text-white">3A</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={itemVars}
          className="flex flex-col gap-6 mt-4 mx-auto max-w-[65ch] text-center text-zinc-300 text-lg leading-relaxed text-pretty">
          <p>
            I'm Victor, a third-year Computer Science student at UBC. I mostly build full-stack web apps, and lately
            I've been getting into machine learning and data science. Right now I'm learning Three.js and thinking a
            lot about how to structure bigger codebases.
          </p>
          <p>
            Outside of school I like to travel, or pick a part of Vancouver I haven't been to and just walk around.
            It usually ends with me looking for somewhere good to eat.
          </p>
        </motion.div>

      </motion.div>
    </div>
  );
}
