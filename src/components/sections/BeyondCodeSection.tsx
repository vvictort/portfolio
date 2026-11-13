import React from "react";
import { ArrowUpRight } from "lucide-react";
import photos from "../../data/photography.json";
import { motion } from "framer-motion";

export function BeyondCodeSection() {
  const containerVars = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };
  const itemVars = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5 } },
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
        className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        {[
          { key: "outdoor", label: "Outdoors", desc: "Touching grass activities", href: "/outdoor" },
          { key: "food", label: "Food", desc: "Trying new spots and dishes", href: "/food" },
        ].map((item) => {
          const logs = [...photos[item.key as keyof typeof photos]].sort((a, b) => b.date.localeCompare(a.date));
          const cover = logs[0]?.images[0];
          return (
            <motion.a
              href={item.href}
              variants={itemVars}
              key={item.key}
              className="bg-[#050505] border border-white/10 rounded-sm overflow-hidden flex flex-col group hover:border-white/25 transition-colors">
              <div className="relative aspect-[16/9] overflow-hidden bg-zinc-900 border-b border-white/10">
                {cover && (
                  <img
                    src={cover}
                    alt=""
                    loading="lazy"
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-[1.02] transition-all duration-700"
                  />
                )}
              </div>
              <div className="p-6 md:p-8 flex flex-col gap-3">
                <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.14em]">
                  <span className="text-primary">{item.label}</span>
                  <span className="text-zinc-400">{String(logs.length).padStart(2, "0")} entries</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <p className="text-zinc-300 text-base leading-relaxed">{item.desc}</p>
                  <ArrowUpRight className="w-5 h-5 shrink-0 text-zinc-500 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                </div>
              </div>
            </motion.a>
          );
        })}
      </motion.div>
    </div>
  );
}
