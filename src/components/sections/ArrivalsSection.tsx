import React from "react";
import { ArrowUpRight, Plane } from "lucide-react";
import { motion } from "framer-motion";
import { deckCell, deckPanel } from "../ui/Deck";

const contacts = [
  {
    id: "GIT",
    name: "GitHub",
    handle: "@vvictort",
    link: "https://github.com/vvictort",
  },
  {
    id: "LIN",
    name: "LinkedIn",
    handle: "vvictort20",
    link: "https://linkedin.com/in/vvictort20",
  },
];

export function ArrivalsSection() {
  const containerVars = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };
  const itemVars = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-5 md:px-8 flex flex-col pb-12">
      <div className={deckPanel}>
        <motion.div
          variants={containerVars}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-px">
          {contacts.map((contact, i) => (
            <motion.a
              variants={itemVars}
              key={i}
              href={contact.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`${deckCell} hover:bg-[#0a0a0a] focus-visible:bg-[#0a0a0a] transition-colors duration-300 p-6 md:p-8 flex flex-col group relative overflow-hidden transform-gpu backface-hidden`}>
              <div className="flex items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                  <span className="font-display text-4xl md:text-5xl text-white">{contact.id}</span>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-xl font-medium tracking-[-0.02em] text-white group-hover:text-primary group-focus-visible:text-primary transition-colors duration-300">
                      {contact.name}
                    </h3>
                    <span className="text-zinc-400 font-mono text-sm">{contact.handle}</span>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 shrink-0 text-zinc-500 group-hover:text-primary group-focus-visible:text-primary group-hover:translate-x-0.5 group-focus-visible:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-visible:-translate-y-0.5 transition-all duration-300" aria-hidden="true" />
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>

      <div className="mt-24 md:mt-32 pt-8 pb-8 flex flex-col md:flex-row items-center justify-between border-t border-white/10 text-zinc-400 font-mono text-xs uppercase tracking-[0.14em] gap-4 text-center md:text-left">
        <div className="flex items-center gap-2">
          <span className="w-12 border-t border-dashed border-white/25" aria-hidden="true" />
          <Plane className="w-4 h-4 rotate-45 text-primary" aria-hidden="true" /> VICTOR THAI
        </div>
        <div>Built with Astro, React + Tailwind CSS</div>
        <div>© 2026</div>
      </div>
    </div>
  );
}
