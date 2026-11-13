import React from "react";
import { ArrowUpRight, Plane } from "lucide-react";
import { motion } from "framer-motion";
import { DeckBar, deckCell, deckPanel } from "../ui/Deck";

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
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-5 md:px-8 flex flex-col pb-12">
      <motion.div
        variants={containerVars}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className={deckPanel}>
        <DeckBar title="Arrivals · External links" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px">
          {contacts.map((contact) => (
            <motion.a
              variants={itemVars}
              key={contact.id}
              href={contact.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`${deckCell} hover:bg-[#0a0a0a] transition-colors duration-300 p-6 md:p-8 flex items-center justify-between gap-6 group`}>
              <div className="flex items-center gap-5">
                <span className="font-display text-4xl text-primary">{contact.id}</span>
                <div className="flex flex-col gap-1">
                  <h3 className="text-xl font-medium tracking-[-0.02em] text-white group-hover:text-primary transition-colors duration-300">
                    {contact.name}
                  </h3>
                  <span className="text-zinc-400 font-mono text-sm">{contact.handle}</span>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-zinc-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
            </motion.a>
          ))}
        </div>
      </motion.div>

      <div className="mt-24 md:mt-32 pt-8 pb-8 flex flex-col md:flex-row items-center justify-between border-t border-white/5 text-zinc-400 font-mono text-xs uppercase tracking-widest px-4 gap-4 text-center md:text-left">
        <div className="flex items-center gap-2">
          <Plane className="w-4 h-4" /> VICTOR THAI
        </div>
        <div>Built with Astro, React + Tailwind CSS</div>
        <div>© 2026</div>
      </div>
    </div>
  );
}
