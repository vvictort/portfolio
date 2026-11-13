import React from "react";
import { UtensilsCrossed, Mountain } from "lucide-react";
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
          { icon: Mountain, label: "Outdoors", desc: "Touching grass activities", href: "/outdoor" },
          { icon: UtensilsCrossed, label: "Food", desc: "Trying new spots and dishes", href: "/food" },
        ].map((item, i) => (
          <motion.a
            href={item.href}
            variants={itemVars}
            key={i}
            className="cursor-pointer bg-[#050505] border border-white/10 rounded-sm p-8 flex flex-col gap-4 group hover:border-primary/50 transition-colors">
            <item.icon className="w-8 h-8 text-zinc-400 group-hover:text-primary transition-colors" />
            <h3 className="text-xl font-medium tracking-tight text-white mt-2">{item.label}</h3>
            <p className="text-zinc-400 text-base leading-relaxed">{item.desc}</p>
          </motion.a>
        ))}
      </motion.div>
    </div>
  );
}
