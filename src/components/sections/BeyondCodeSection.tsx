import React from "react";
import { UtensilsCrossed, Mountain, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { DeckBar, DeckLabel, deckCell, deckPanel } from "../ui/Deck";
import photos from "../../data/photography.json";

export function BeyondCodeSection() {
  const containerVars = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };
  const itemVars = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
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
        <span className="text-zinc-400 font-mono text-xs tracking-[0.14em] uppercase">GATE D4 / BEYOND CODE</span>
        <h2 className="text-4xl md:text-6xl font-medium tracking-[-0.04em] leading-[1.05] text-white text-balance mb-6">
            Beyond Code
            <span className="block mt-2 text-2xl md:text-4xl tracking-[-0.03em] text-white/40">Off the clock.</span>
          </h2>
        <p className="text-zinc-300 text-lg max-w-[65ch] leading-relaxed text-pretty mb-12">
          Life outside the IDE. Exploring the physical world and finding inspiration in everyday things.
        </p>
      </motion.div>

      <motion.div
        variants={containerVars}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className={deckPanel}>
        <DeckBar title="Layover · Off the clock · Gate D4" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px">
          {[
            { icon: Mountain, label: "Outdoors", desc: "Touching grass activities", href: "/outdoor", logs: photos.outdoor },
            { icon: UtensilsCrossed, label: "Food", desc: "Trying new spots and dishes", href: "/food", logs: photos.food },
          ].map((item) => (
            <motion.a
              href={item.href}
              variants={itemVars}
              key={item.label}
              className={`${deckCell} p-6 md:p-8 flex flex-col gap-6 group hover:bg-[#0a0a0a] transition-colors`}>
              <div className="flex items-center justify-between">
                <DeckLabel className="text-primary">{item.label}</DeckLabel>
                <item.icon className="w-5 h-5 text-zinc-500 group-hover:text-primary transition-colors" />
              </div>
              <div className="flex items-end justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <span className="font-display text-5xl text-white">{String(item.logs.length).padStart(2, "0")}</span>
                  <DeckLabel>Logs filed</DeckLabel>
                </div>
                <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-zinc-400 group-hover:text-white transition-colors">
                  Open log <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
              <p className="text-zinc-400 text-base leading-relaxed">{item.desc}</p>
            </motion.a>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
