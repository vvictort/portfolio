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
    <div className="w-full max-w-6xl mx-auto px-5 md:px-8 pt-28 pb-12 md:pb-16 flex flex-col gap-8">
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
          <div aria-hidden="true" className="pointer-events-none absolute inset-1.5 text-zinc-400/70">
            <span className="absolute left-0 top-0 size-2.5 border-l border-t border-current" />
            <span className="absolute right-0 top-0 size-2.5 border-r border-t border-current" />
            <span className="absolute bottom-0 left-0 size-2.5 border-b border-l border-current" />
            <span className="absolute bottom-0 right-0 size-2.5 border-b border-r border-current" />
          </div>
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

            <div className="flex flex-col items-center justify-center md:pl-8 relative">
              <span className="text-zinc-400 font-mono text-xs uppercase mb-2 tracking-[0.14em]">Gate</span>
              <span className="font-mono text-5xl font-medium leading-none text-primary md:text-6xl">A1</span>
              <span className="mt-3 inline-flex items-center gap-2 border border-white/15 bg-white/[0.03] px-2 py-1 font-mono text-xs uppercase tracking-[0.14em] text-green-400">
                <span aria-hidden="true" className="size-1.5 shrink-0 bg-current" />
                Boarding
              </span>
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
