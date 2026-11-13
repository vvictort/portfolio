import React from "react";
import { motion } from "framer-motion";
import { InteractiveMap } from "../ui/InteractiveMap";

export function JourneySection() {
  const containerVars = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };
  const itemVars = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-5 md:px-8 py-28">
      <motion.div
        variants={containerVars}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="flex flex-col relative">
        <div data-scroll-anchor className="flex flex-col gap-2">
          <span className="text-zinc-400 font-mono text-xs tracking-widest uppercase">GATE B2 · JOURNEY</span>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-white text-balance mb-12">Flight Path</h2>
        </div>

        <div className="mt-8">
          <InteractiveMap />
        </div>
      </motion.div>
    </div>
  );
}
