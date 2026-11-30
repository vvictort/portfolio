import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Trophy, X } from "lucide-react";
import { motion } from "framer-motion";

export interface Project {
  code: string;
  context: string;
  gate: string;
  title: string;
  date: string;
  category: string;
  summary: string;
  stack: Record<string, string[]>;
  contributions: string[];
  github?: string;
  live?: string;
  devpost?: string;
  awards?: string[];
}

interface Props {
  projects: Project[];
}

const supportingTools = new Set(["Vite", "Framer Motion", "React Router", "Base UI"]);

function ProjectLinks({ proj }: { proj: Project }) {
  const links = [
    ["Repo", proj.github],
    ["Live", proj.live],
    ["Devpost", proj.devpost],
  ].filter(([, href]) => href);
  return (
    <div className="relative z-20 flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-x-5 text-sm">
      {links.map(([label, href]) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 py-2 text-zinc-300 hover:text-primary focus-visible:text-primary transition-colors">
          {label}
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

function ProjectAwards({ proj }: { proj: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
      {proj.awards?.map((a) => (
        <span key={a} className="flex items-center gap-1.5 text-primary">
          <Trophy className="w-3.5 h-3.5" aria-hidden="true" />
          {a}
        </span>
      ))}
    </div>
  );
}

export function DestinationsSection({ projects }: Props) {
  const [selected, setSelected] = useState<Project | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (selected) dialogRef.current?.showModal();
  }, [selected]);
  const containerVars = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.08 } },
  };
  const itemVars = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.35 } },
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-5 md:px-8 py-28 flex flex-col gap-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        data-scroll-anchor
        className="flex flex-col gap-2 relative">
        <span className="text-zinc-400 font-mono text-xs tracking-[0.14em] uppercase">GATE C3 / PROJECTS</span>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-0 mb-4 md:mb-0">
          <h2 className="text-4xl md:text-6xl font-medium tracking-[-0.04em] leading-[1.05] text-white text-balance">
            Destinations
            <span className="block mt-3 text-xl md:text-2xl font-normal tracking-[-0.02em] leading-snug text-zinc-400">What I've built.</span>
          </h2>
          <a
            href="https://github.com/vvictort"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 py-2 text-sm text-zinc-300 hover:text-primary focus-visible:text-primary transition-colors mt-2 md:mt-0">
            More on GitHub <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </motion.div>

      <motion.div
        variants={containerVars}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
        {projects.map((proj, i) => (
          <motion.div
            variants={itemVars}
            key={i}
            className="group relative cursor-pointer bg-[#050505] border border-white/10 rounded-sm hover:border-primary/30 focus-within:border-primary/30 transition-colors duration-300 flex flex-col overflow-hidden h-full transform-gpu backface-hidden">
            <div className="p-7 md:p-10 relative z-10 flex flex-col flex-1">
              <div className="flex items-center justify-between gap-4 mb-8 font-mono text-xs uppercase tracking-[0.14em]">
                <span className="text-primary shrink-0 whitespace-nowrap">
                  Gate {proj.gate} · {proj.code}
                </span>
                <span className="text-zinc-400 min-w-0 text-right">
                  {proj.context}
                </span>
              </div>

              <h3 className="flex items-start justify-between gap-6 text-2xl leading-snug font-medium tracking-[-0.02em] text-white mb-4 text-balance">
                {/* Stretched button: the whole card opens the details, links sit above it */}
                <button
                  type="button"
                  onClick={() => setSelected(proj)}
                  className="text-left group-hover:text-primary group-focus-within:text-primary transition-colors duration-300 after:absolute after:inset-0 after:z-10 focus-visible:outline-none after:rounded-sm focus-visible:after:ring-2 focus-visible:after:ring-primary/60">
                  {proj.title}
                </button>
              </h3>

              {!!proj.awards?.length && (
                <div className="mb-8">
                  <ProjectAwards proj={proj} />
                </div>
              )}

              <p className="text-zinc-300 text-base leading-relaxed mb-8 flex-1 max-w-[65ch] text-pretty">{proj.summary}</p>

              {(() => {
                const all = Object.values(proj.stack).flat().sort(
                  (a, b) => Number(supportingTools.has(a)) - Number(supportingTools.has(b)),
                );
                return (
                  <div className="flex flex-wrap gap-2 mb-10">
                    {all.slice(0, 5).map((tag) => (
                      <span key={tag} className="px-2.5 py-1 rounded-sm font-mono text-xs tracking-wide text-zinc-300 border border-white/10">
                        {tag}
                      </span>
                    ))}
                    {all.length > 5 && (
                      <span className="px-2.5 py-1 font-mono text-xs tracking-wide text-zinc-400">+{all.length - 5}</span>
                    )}
                  </div>
                );
              })()}

              <div className="pt-6 border-t border-white/10 mt-auto flex flex-wrap items-center justify-between gap-4 text-sm">
                <span className="flex items-center gap-1.5 text-zinc-200 group-hover:text-primary group-focus-within:text-primary transition-colors">
                  Project details
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-focus-within:translate-x-0.5 transition-transform" aria-hidden="true" />
                </span>
                <ProjectLinks proj={proj} />
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <dialog
        ref={dialogRef}
        onClose={() => setSelected(null)}
        onClick={(e) => e.target === dialogRef.current && dialogRef.current.close()}
        aria-labelledby="project-dialog-title"
        className="m-auto w-[calc(100%-2rem)] max-w-2xl max-h-[85vh] bg-[#0a0a0a] text-white border border-white/10 rounded-sm p-0 backdrop:bg-black/75"
        data-lenis-prevent>
        {selected && (
          <div className="p-6 md:p-8 flex flex-col gap-8">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-3">
                <span className="text-primary font-mono text-xs tracking-[0.14em] uppercase">
                  GATE {selected.gate} · {selected.code} · {selected.context}
                </span>
                <h3 id="project-dialog-title" className="text-3xl font-medium tracking-tight text-balance">
                  {selected.title}
                </h3>
                {!!selected.awards?.length && <ProjectAwards proj={selected} />}
              </div>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close"
                className="shrink-0 p-2 -m-2 rounded-sm text-zinc-400 hover:text-white hover:bg-white/5 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-zinc-300 leading-relaxed text-pretty">{selected.summary}</p>

            <section className="flex flex-col gap-4">
              <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">What I did</h4>
              <ul className="flex flex-col gap-3">
                {selected.contributions.map((c) => (
                  <li key={c} className="flex gap-3 text-zinc-300 text-sm leading-relaxed">
                    {c}
                  </li>
                ))}
              </ul>
            </section>

            <section className="flex flex-col gap-4">
              <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">Tech stack</h4>
              <dl className="flex flex-col gap-3">
                {Object.entries(selected.stack).map(([group, items]) => (
                  <div key={group} className="grid grid-cols-1 sm:grid-cols-[8rem_1fr] gap-2 sm:gap-4">
                    <dt className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400 sm:pt-1.5">{group}</dt>
                    <dd className="flex flex-wrap gap-2">
                      {items.map((t) => (
                        <span key={t} className="px-2.5 py-1 rounded-sm font-mono text-xs tracking-wide text-zinc-300 border border-white/10">
                          {t}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <div className="pt-6 border-t border-white/10">
              <ProjectLinks proj={selected} />
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
