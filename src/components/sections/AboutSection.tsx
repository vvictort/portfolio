import React from "react";
import { Plane } from "lucide-react";
import { motion } from "framer-motion";
import { DeckBar, DeckLabel, deckCell, deckPanel } from "../ui/Deck";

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
        <motion.div variants={itemVars} className={deckPanel}>
          <DeckBar title="Boarding pass · UBC Computer Science" status="Boarding" tone="green" />

          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-px">
            <div className={`${deckCell} px-5 py-8 md:px-8 flex items-center gap-6 md:gap-10`}>
              <div className="flex flex-col gap-2">
                <span className="text-5xl md:text-7xl font-display tracking-wider text-white">YVR</span>
                <DeckLabel>Origin</DeckLabel>
              </div>
              <div className="flex-1 flex items-center gap-3" aria-hidden="true">
                <span className="flex-1 border-t border-dashed border-white/20" />
                <Plane className="w-5 h-5 text-primary rotate-45" />
                <span className="flex-1 border-t border-dashed border-white/20" />
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className="text-5xl md:text-7xl font-display tracking-wider text-white">DEV</span>
                <DeckLabel>Destination</DeckLabel>
              </div>
            </div>
            <div className={`${deckCell} px-5 py-6 md:px-8 flex md:flex-col items-center md:items-start justify-between md:justify-center gap-2`}>
              <DeckLabel>Gate</DeckLabel>
              <span className="text-5xl md:text-7xl font-display text-primary">A1</span>
            </div>
          </div>

          <dl className="grid grid-cols-2 md:grid-cols-4 gap-px">
            {[
              ["Passenger", "THAI, VICTOR"],
              ["Date", "2024-PRESENT"],
              ["Flight", "VT2026"],
              ["Seat", "3A"],
            ].map(([k, v]) => (
              <div key={k} className={`${deckCell} px-5 py-4 md:px-8 flex flex-col gap-1.5`}>
                <dt><DeckLabel>{k}</DeckLabel></dt>
                <dd className="font-mono text-sm text-white">{v}</dd>
              </div>
            ))}
          </dl>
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
