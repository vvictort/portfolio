import React from "react";
import { UtensilsCrossed, Mountain, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { DeckLabel, deckCell, deckPanel } from "../ui/Deck";
import photos from "../../data/photography.json";

export function BeyondCodeSection() {
  return (
    <div className="w-full max-w-6xl mx-auto px-5 md:px-8 flex flex-col gap-8 md:gap-12">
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
            <span className="block mt-3 text-xl md:text-2xl font-normal tracking-[-0.02em] leading-snug text-zinc-400">Off the clock.</span>
          </h2>
        <p className="text-zinc-300 text-lg max-w-[65ch] leading-relaxed text-pretty mb-4">
          Outside of school I like to travel, or pick a part of Vancouver I haven't been to and just walk around.
          It usually ends with me looking for somewhere good to eat.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className={deckPanel}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px">
          {[
            { icon: Mountain, label: "Outdoors", desc: "Touching grass activities", href: "/outdoor", logs: photos.outdoor },
            { icon: UtensilsCrossed, label: "Food", desc: "Trying new spots and dishes", href: "/food", logs: photos.food },
          ].map((item) => (
            <a
              href={item.href}
              key={item.label}
              className={`${deckCell} p-6 md:p-8 flex flex-col gap-6 group hover:bg-[#0a0a0a] focus-visible:bg-[#0a0a0a] transition-colors`}>
              <div className="flex items-center justify-between">
                <DeckLabel className="text-zinc-200">{item.label}</DeckLabel>
                <item.icon className="w-5 h-5 text-zinc-500 group-hover:text-primary group-focus-visible:text-primary transition-colors" aria-hidden="true" />
              </div>
              <p className="text-zinc-400 text-base leading-relaxed">{item.desc}</p>
              <div className="flex items-end justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <span className="font-display text-5xl text-white">{String(item.logs.length).padStart(2, "0")}</span>
                  <DeckLabel>Photo sets</DeckLabel>
                </div>
                <span className="flex items-center gap-1.5 text-sm text-zinc-300 group-hover:text-white group-focus-visible:text-white transition-colors">
                  View photos <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-focus-visible:translate-x-0.5 transition-transform" aria-hidden="true" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
