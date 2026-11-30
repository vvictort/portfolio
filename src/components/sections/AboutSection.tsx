import React from "react";
import { Plane } from "lucide-react";
import { motion } from "framer-motion";
import { deckCell, deckPanel } from "../ui/Deck";

const flightDetails = [
  ["Passenger", "THAI, VICTOR"],
  ["Date", "2024-PRESENT"],
  ["Flight", "VT2026"],
  ["Seat", "3A"],
];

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
        <motion.div variants={itemVars} className={deckPanel}>
          <div className="grid gap-px md:grid-cols-[minmax(0,1fr)_10rem]">
            <div className={`${deckCell} grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 px-4 py-6 sm:gap-6 sm:px-6 md:py-8`}>
              <div className="flex flex-col gap-2">
                <span className="font-display text-3xl leading-none tracking-wider text-white sm:text-5xl lg:text-6xl">YVR</span>
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-zinc-400">Origin</span>
              </div>

              <div aria-hidden="true" className="flex min-w-0 items-center">
                <span className="flex-1 border-t border-dashed border-white/20" />
                <div className="relative grid size-14 shrink-0 place-items-center rounded-full border border-white/25 sm:size-20 md:size-24">
                  <span className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#facc1529,transparent_70deg)]" />
                  <span className="absolute inset-[22%] rounded-full border border-white/15" />
                  <span className="absolute inset-y-0 left-1/2 w-px bg-white/10" />
                  <span className="absolute inset-x-0 top-1/2 h-px bg-white/10" />
                  <span className="absolute left-1/2 top-0 h-[23%] w-px bg-primary/75" />
                  <Plane className="relative size-4 rotate-45 text-primary sm:size-5" />
                </div>
                <span className="flex-1 border-t border-dashed border-white/20" />
              </div>

              <div className="flex flex-col items-end gap-2">
                <span className="font-display text-3xl leading-none tracking-wider text-white sm:text-5xl lg:text-6xl">DEV</span>
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-zinc-400">Destination</span>
              </div>
            </div>

            <div className={`${deckCell} flex items-center gap-3 px-4 py-3 sm:px-6 md:flex-col md:justify-center md:gap-1.5`}>
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">Gate</span>
              <span className="font-display text-3xl leading-none text-primary md:text-5xl">A1</span>
              <span className="ml-auto flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-green-400 md:ml-0">
                <span aria-hidden="true" className="size-1.5 shrink-0 bg-current" />
                Boarding
              </span>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-px sm:grid-cols-4">
            {flightDetails.map(([label, value]) => (
              <div key={label} className={`${deckCell} flex flex-col gap-1 px-4 py-3 font-mono sm:px-6`}>
                <dt className="text-xs uppercase tracking-[0.14em] text-zinc-400">{label}</dt>
                <dd className="text-sm text-zinc-100">{value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </motion.div>
    </div>
  );
}
