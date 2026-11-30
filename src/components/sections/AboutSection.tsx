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
        <motion.div variants={itemVars} className={deckPanel}>
          <div className="grid gap-px md:grid-cols-[minmax(0,1fr)_10.5rem]">
            <div className="relative isolate flex min-h-40 items-center overflow-hidden bg-[#0b0e11] px-4 py-6 sm:px-6 md:min-h-48 md:px-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,#ffffff14_1px,transparent_1px),linear-gradient(to_bottom,#ffffff14_1px,transparent_1px)] [background-size:24px_24px]"
              />
              <img
                src="/terrain.svg"
                alt=""
                className="pointer-events-none absolute inset-y-0 right-0 -z-10 h-full w-4/5 object-cover object-center opacity-80 [mask-image:linear-gradient(to_right,transparent,#000_48%)]"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 right-5 flex items-end gap-2 text-zinc-400/55 md:right-8">
                {[true, false, false, true, false, false, true].map((major, i) => (
                  <span key={i} className={major ? "h-2 border-l border-current" : "h-1 border-l border-current"} />
                ))}
              </div>

              <div className="grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-2 sm:gap-x-5">
                <div className="flex flex-col gap-2">
                  <span className="font-mono text-3xl font-medium leading-none tracking-tight text-white sm:text-5xl">
                    YVR
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-300">Origin</span>
                </div>

                <div aria-hidden="true" className="flex items-center">
                  <span className="size-2 shrink-0 rounded-full border border-primary/70 bg-[#0b0e11]" />
                  <span className="h-px flex-1 bg-primary/60" />
                  <span className="grid size-7 shrink-0 place-items-center rounded-full border border-primary/50 bg-[#0b0e11] sm:size-9">
                    <Plane className="size-3.5 rotate-45 text-primary sm:size-4" />
                  </span>
                  <span className="h-px flex-1 bg-primary/80" />
                  <span className="size-2 shrink-0 rounded-full bg-primary" />
                </div>

                <div className="flex flex-col items-end gap-2">
                  <span className="font-mono text-3xl font-medium leading-none tracking-tight text-white sm:text-5xl">
                    DEV
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-300">Destination</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 bg-[#0e1216] px-4 py-3 font-mono sm:px-6 md:flex-col md:justify-center md:gap-2.5">
              <span className="text-xs uppercase tracking-[0.14em] text-zinc-300">Gate</span>
              <span className="relative grid h-10 w-16 shrink-0 place-items-center bg-primary/5 text-2xl leading-none text-primary md:h-14 md:w-20 md:text-4xl">
                <span aria-hidden="true" className="absolute left-0 top-0 size-2 border-l border-t border-primary/70" />
                <span aria-hidden="true" className="absolute right-0 top-0 size-2 border-r border-t border-primary/70" />
                <span aria-hidden="true" className="absolute bottom-0 left-0 size-2 border-b border-l border-primary/70" />
                <span aria-hidden="true" className="absolute bottom-0 right-0 size-2 border-b border-r border-primary/70" />
                A1
              </span>
              <span className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-green-400">
                <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-current" />
                Boarding
              </span>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-px md:grid-cols-4">
            {flightDetails.map(([label, value]) => (
              <div key={label} className={`${deckCell} flex flex-col gap-1.5 px-4 py-3.5 font-mono sm:px-6 md:px-8`}>
                <dt className="text-xs uppercase tracking-[0.14em] text-zinc-400">{label}</dt>
                <dd className="text-sm text-white">{value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

      </motion.div>
    </div>
  );
}
