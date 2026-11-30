import React from "react";
import { Plane } from "lucide-react";
import { motion } from "framer-motion";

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
          className="grid overflow-hidden rounded-sm border border-white/15 bg-[#050505] md:grid-cols-[minmax(0,1fr)_26%]">
          <div className="flex min-w-0 flex-col">
            <div className="flex flex-1 items-center px-5 py-8 sm:px-8 sm:py-10">
              <div className="grid w-full max-w-lg grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 sm:gap-x-6">
                <div className="flex flex-col gap-2">
                  <span className="font-display text-4xl leading-none tracking-wider text-white sm:text-6xl">YVR</span>
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">Origin</span>
                </div>

                <div aria-hidden="true" className="flex items-center gap-1.5 sm:gap-3">
                  <span className="h-px flex-1 bg-primary/55" />
                  <Plane className="size-4 shrink-0 rotate-45 text-primary sm:size-5" />
                  <span className="flex-1 border-t border-dashed border-white/40" />
                </div>

                <div className="flex flex-col items-end gap-2">
                  <span className="font-display text-4xl leading-none tracking-wider text-white sm:text-6xl">DEV</span>
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">Destination</span>
                </div>
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-px border-t border-white/10 bg-white/10 sm:grid-cols-[1.2fr_1.1fr_1fr_0.7fr]">
              {flightDetails.map(([label, value]) => (
                <div key={label} className="flex flex-col gap-1.5 bg-[#050505] px-5 py-3.5 font-mono sm:px-4 sm:first:pl-8">
                  <dt className="text-xs uppercase tracking-[0.14em] text-zinc-400">{label}</dt>
                  <dd className="text-sm text-white">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative isolate flex min-h-40 flex-col items-center justify-center gap-2.5 border-t border-dashed border-white/30 bg-[#121417] px-5 py-6 md:border-l md:border-t-0">
            <img
              src="/terrain.svg"
              alt=""
              className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover object-[68%_50%]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,#101113_12%,#10111350_57%,transparent_90%)]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 z-10 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-black"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-0 z-10 size-4 translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-black md:bottom-0 md:left-0 md:right-auto md:top-auto md:-translate-x-1/2 md:translate-y-1/2"
            />
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-200">Gate</span>
            <span className="font-display text-6xl leading-none text-primary">A1</span>
            <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-green-400">
              <span aria-hidden="true" className="size-1.5 shrink-0 bg-current" />
              Boarding
            </span>
          </div>
        </motion.div>

      </motion.div>
    </div>
  );
}
