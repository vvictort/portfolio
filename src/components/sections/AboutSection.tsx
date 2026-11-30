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
            <span className="block mt-3 text-xl md:text-2xl font-normal tracking-[-0.02em] leading-snug text-zinc-400">Who's on board.</span>
          </h2>
        <p className="text-zinc-300 text-lg leading-relaxed text-pretty">
          I'm Victor, a third-year Computer Science student at UBC. I build full-stack web apps,
          explore machine learning and data science, and enjoy figuring out how larger codebases fit together.
        </p>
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
              <div className="flex-1 border-t border-dashed border-white/20" />
              <Plane className="w-5 h-5 text-primary rotate-45" aria-hidden="true" />
              <div className="flex-1 border-t border-dashed border-white/20" />
            </div>

            <div className="flex flex-col text-center md:text-right md:pr-8 md:border-r border-white/10">
              <span className="text-5xl md:text-7xl font-display tracking-wider text-white">
                DEV
              </span>
              <span className="text-zinc-400 font-mono text-xs mt-2 uppercase tracking-[0.14em]">Destination</span>
            </div>

            <div className="relative isolate flex flex-col items-center justify-center md:pl-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-y-2 left-1/2 -z-10 w-48 -translate-x-1/2 md:-right-8 md:left-auto md:w-60 md:translate-x-0">
                <div className="terrain-accent h-full opacity-80" />
              </div>
              <span className="text-zinc-400 font-mono text-xs uppercase mb-2 tracking-[0.14em]">Gate</span>
              <span className="relative text-primary text-5xl md:text-6xl font-display">
                <span aria-hidden="true" className="absolute -left-2 top-1 size-1.5 border-l border-t border-primary/45" />
                A1
                <span aria-hidden="true" className="absolute -right-2 bottom-1 size-1.5 border-b border-r border-primary/45" />
              </span>
              <div className="flex items-center gap-2 mt-3">
                <span className="text-green-400 font-mono text-xs uppercase tracking-[0.14em]">
                  Boarding
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 relative z-10 pt-6 border-t border-white/10">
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

      </motion.div>
    </div>
  );
}
