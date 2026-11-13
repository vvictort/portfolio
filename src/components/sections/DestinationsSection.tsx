import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, FolderGit2, ExternalLink, Trophy, X } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "../../utils";

export interface Project {
  code: string;
  context: string;
  gate: string;
  status: string;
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

function ProjectLinks({ proj }: { proj: Project }) {
  return (
    <div className="relative z-20 flex items-center gap-4">
      {proj.github && (
        <a
          href={proj.github}
          target="_blank"
          rel="noreferrer"
          className="flex-1 flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-sm py-3 text-sm font-medium transition-colors duration-300">
          <FolderGit2 className="w-4 h-4" />
          <span>Repo</span>
        </a>
      )}
      {proj.live && (
        <a
          href={proj.live}
          target="_blank"
          rel="noreferrer"
          className="flex-1 flex items-center justify-center gap-2 bg-primary/10 hover:bg-primary/20 border border-primary/30 text-primary rounded-sm py-3 text-sm font-medium transition-colors duration-300">
          <ExternalLink className="w-4 h-4" />
          <span>Live site</span>
        </a>
      )}
      {proj.devpost && (
        <a
          href={proj.devpost}
          target="_blank"
          rel="noreferrer"
          className="flex-1 flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-sm py-3 text-sm font-medium transition-colors duration-300">
          <ExternalLink className="w-4 h-4" />
          <span>Devpost</span>
        </a>
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const landed = status === "LANDED";
  return (
    <div className="inline-flex self-start items-center gap-2 px-3 py-1.5 rounded-sm border border-white/10">
      <span className={cn("w-1.5 h-1.5 rounded-full", landed ? "bg-green-400" : "bg-sky-400")} />
      <span className={cn("font-mono text-xs uppercase tracking-[0.14em]", landed ? "text-green-400" : "text-sky-400")}>
        {status}
      </span>
    </div>
  );
}

function AwardBadge({ award }: { award: string }) {
  return (
    <div className="inline-flex self-start items-center gap-2 px-3 py-1.5 rounded-sm border border-primary/40 bg-primary/10 text-primary">
      <Trophy className="w-3.5 h-3.5 shrink-0" />
      <span className="font-mono text-xs uppercase tracking-[0.14em]">Winner · {award}</span>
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
            <span className="block mt-2 text-2xl md:text-4xl tracking-[-0.03em] text-white/40">What I've built.</span>
          </h2>
          <a
            href="https://github.com/vvictort"
            className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors text-sm font-medium mt-2 md:mt-0">
            All flights on GitHub <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </motion.div>

      <motion.div
        variants={containerVars}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        {projects.map((proj, i) => (
          <motion.div
            variants={itemVars}
            key={i}
            className="group relative cursor-pointer bg-[#050505] border border-white/10 rounded-sm hover:border-primary/30 transition-colors duration-300 flex flex-col overflow-hidden h-full transform-gpu backface-hidden">
            <div className="p-6 md:p-8 relative z-10 flex flex-col flex-1">
              <div className="flex items-center justify-between gap-4 mb-6 font-mono text-xs uppercase tracking-[0.14em]">
                <span className="text-primary">
                  Gate {proj.gate} · {proj.code}
                </span>
                <span className="text-zinc-400 truncate">{proj.context}</span>
              </div>

              <h3 className="flex items-center justify-between gap-4 text-2xl font-medium tracking-[-0.02em] text-white mb-3 text-balance">
                {/* Stretched button: the whole card opens the details, links sit above it */}
                <button
                  type="button"
                  onClick={() => setSelected(proj)}
                  className="text-left group-hover:text-primary transition-colors duration-300 after:absolute after:inset-0 after:z-10 focus-visible:outline-none after:rounded-sm focus-visible:after:ring-2 focus-visible:after:ring-primary/60">
                  {proj.title}
                </button>
                <ArrowUpRight
                  aria-hidden="true"
                  className="w-5 h-5 shrink-0 text-zinc-500 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300"
                />
              </h3>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-5 font-mono text-xs uppercase tracking-[0.14em]">
                <span className={cn("flex items-center gap-2", proj.status === "LANDED" ? "text-green-400" : "text-sky-400")}>
                  <span className={cn("w-1.5 h-1.5 rounded-full", proj.status === "LANDED" ? "bg-green-400" : "bg-sky-400")} />
                  {proj.status}
                </span>
                {proj.awards?.map((a) => (
                  <span key={a} className="flex items-center gap-1.5 text-primary">
                    <Trophy className="w-3.5 h-3.5" aria-hidden="true" />
                    {a}
                  </span>
                ))}
              </div>

              <p className="text-zinc-300 text-base leading-relaxed mb-6 flex-1 max-w-[65ch] text-pretty">{proj.summary}</p>

              {(() => {
                const all = Object.values(proj.stack).flat();
                return (
                  <div className="flex flex-wrap gap-2 mb-6">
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

              <div className="pt-5 border-t border-white/10 mt-auto flex items-center justify-between gap-4 font-mono text-xs uppercase tracking-[0.14em]">
                <span className="text-zinc-400 group-hover:text-white transition-colors">Flight details</span>
                <div className="relative z-20 flex items-center gap-5">
                  {[
                    ["Repo", proj.github],
                    ["Live", proj.live],
                    ["Devpost", proj.devpost],
                  ]
                    .filter(([, href]) => href)
                    .map(([label, href]) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1 py-2 text-zinc-300 hover:text-primary transition-colors">
                        {label}
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ))}
                </div>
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
                <div className="flex flex-wrap gap-2">
                  <StatusBadge status={selected.status} />
                  {selected.awards?.map((a) => <AwardBadge key={a} award={a} />)}
                </div>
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
                    <span className="mt-2 w-1 h-1 shrink-0 rounded-full bg-primary" />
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
