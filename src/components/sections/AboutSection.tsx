import React from "react";
import { Plane, MapPin, GraduationCap, Code, Timer } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "../../utils";

const phaseToneClasses: Record<string, string> = {
  TAXIING: "text-amber-300",
  CLIMBING: "text-sky-400",
  CRUISING: "text-green-400",
};

export function AboutSection() {
  const skills = {
    LANGUAGES: [
      { name: "Java", status: "CRUISING" },
      { name: "TypeScript", status: "CLIMBING" },
      { name: "JavaScript", status: "CLIMBING" },
      { name: "Python", status: "CLIMBING" },
      { name: "R", status: "CLIMBING" },
      { name: "HTML/CSS", status: "CRUISING" },
    ],
    FRAMEWORKS: [
      { name: "React", status: "CLIMBING" },
      { name: "Tailwind CSS", status: "CLIMBING" },
      { name: "Node.js", status: "CLIMBING" },
      { name: "Astro", status: "TAXIING" },
      { name: "ThreeJS", status: "TAXIING" },
    ],
    "TOOLS & OTHER": [
      { name: "Git", status: "CLIMBING" },
      { name: "scikit-learn", status: "CLIMBING" },
      { name: "Jupyter", status: "CLIMBING" },
      { name: "Figma", status: "CLIMBING" },
      { name: "VS Code", status: "CRUISING" },
    ],
  };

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
        <span className="text-zinc-400 font-mono text-xs tracking-widest uppercase">GATE A1 · ABOUT</span>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white text-balance mb-4">Flight Profile</h2>
      </motion.div>

      <motion.div
        variants={containerVars}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="flex flex-col gap-8">
        <motion.div
          variants={itemVars}
          className="w-full bg-[#0a0a0a] border border-white/10 rounded-sm flex flex-col p-5 md:p-8 relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-center justify-between mb-8 relative z-10 gap-8 md:gap-0">
            <div className="flex flex-col text-center md:text-left">
              <span className="text-5xl md:text-6xl font-mono font-medium tracking-wider text-white">
                YVR
              </span>
              <span className="text-zinc-400 font-mono text-xs mt-2 uppercase tracking-widest">Origin</span>
            </div>

            <div className="flex-1 w-full md:w-auto md:mx-12 flex items-center relative gap-4">
              <div className="flex-1 border-t border-dashed border-zinc-700" />
              <div className="bg-primary/10 p-3 rounded-full border border-primary/20">
                <Plane className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1 border-t border-dashed border-zinc-700" />
            </div>

            <div className="flex flex-col text-center md:text-right md:pr-8 md:border-r border-white/10">
              <span className="text-5xl md:text-6xl font-mono font-medium tracking-wider text-white">
                DEV
              </span>
              <span className="text-zinc-400 font-mono text-xs mt-2 uppercase tracking-widest">Destination</span>
            </div>

            <div className="flex flex-col items-center justify-center md:pl-8 relative">
              <span className="text-zinc-400 font-mono text-xs uppercase mb-2 tracking-widest">Gate</span>
              <div className="px-4 py-2 bg-primary/10 border border-primary/20 rounded-sm">
                <span className="text-primary text-3xl md:text-4xl font-mono font-medium">
                  A1
                </span>
              </div>
              <div className="flex items-center gap-2 mt-3">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                <span className="text-green-500 font-mono text-xs uppercase tracking-widest font-medium">
                  Boarding
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 relative z-10 bg-black/40 p-4 md:p-6 rounded-sm border border-white/5">
            <div className="flex flex-col gap-1.5">
              <span className="text-zinc-400 font-mono text-xs tracking-widest uppercase">Passenger</span>
              <span className="font-mono text-sm text-white font-medium tracking-wider">THAI, VICTOR</span>
            </div>
            <div className="flex flex-col gap-1.5 border-none md:border-solid md:border-l border-white/5 md:pl-8">
              <span className="text-zinc-400 font-mono text-xs tracking-widest uppercase">Date</span>
              <span className="font-mono text-sm text-white font-medium tracking-wider">2024-PRESENT</span>
            </div>
            <div className="flex flex-col gap-1.5 border-none md:border-solid md:border-l border-white/5 md:pl-8 mt-4 md:mt-0">
              <span className="text-zinc-400 font-mono text-xs tracking-widest uppercase">Flight</span>
              <span className="font-mono text-sm text-white font-medium tracking-wider">VT2026</span>
            </div>
            <div className="flex flex-col gap-1.5 border-none md:border-solid md:border-l border-white/5 md:pl-8 mt-4 md:mt-0">
              <span className="text-zinc-400 font-mono text-xs tracking-widest uppercase">Seat</span>
              <span className="font-mono text-sm text-white font-medium tracking-wider">3A</span>
            </div>
          </div>
        </motion.div>

        <motion.div variants={itemVars} className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { icon: MapPin, label: "Location", value: "Vancouver, BC" },
            { icon: GraduationCap, label: "Education", value: "CS @ UBC" },
            { icon: Timer, label: "Year", value: "3rd Year" },
            { icon: Code, label: "Focus", value: "Full-Stack Dev" },
          ].map((item, i) => (
            <div key={i} className="bg-[#0a0a0a] border border-white/5 rounded-sm p-6 flex flex-col gap-4">
              <item.icon className="w-5 h-5 text-primary" />
              <div className="flex flex-col gap-1">
                <span className="text-zinc-400 font-mono text-xs uppercase tracking-widest">{item.label}</span>
                <span className="font-mono text-sm text-white uppercase tracking-wider">{item.value}</span>
              </div>
            </div>
          ))}
        </motion.div>

        <motion.div
          variants={itemVars}
          className="flex flex-col gap-6 mt-4 max-w-[65ch] text-zinc-300 text-lg leading-relaxed text-pretty">
          <p>
            Hey there! I'm Victor, a third-year Computer Science student at the University of British Columbia. I'm
            passionate about building software that makes a difference - from full-stack web applications to machine
            learning projects. Currently exploring ThreeJS, React, and deepening my skills in data science and software
            architecture.
          </p>
          <p>
            When I'm not coding, you'll usually find me traveling to new places or just wandering through different
            parts of the city. I'm always looking for a good meal beyond the screen—love exploring everything from urban
            landscapes to local food scenes. I believe the best software comes from being curious about the world and
            staying open to new experiences.
          </p>
        </motion.div>

        <motion.div variants={itemVars} className="flex flex-col gap-6 pt-16 md:pt-24">
          <span className="text-zinc-400 font-mono text-sm tracking-wide uppercase">IN-FLIGHT EQUIPMENT</span>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="flex flex-col gap-4">
                <span className="text-primary font-mono text-xs font-medium tracking-widest">{category}</span>
                <div className="flex flex-col gap-2">
                  {items.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between bg-[#111] border border-white/5 rounded-sm px-4 py-3">
                      <span className="font-mono text-xs text-white uppercase tracking-wider">{item.name}</span>
                      <span
                        className={cn(
                          "font-mono text-xs tracking-widest",
                          phaseToneClasses[item.status] ??
                          "text-zinc-400",
                        )}>
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
