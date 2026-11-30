import { ArrowUpRight } from "lucide-react";

export function ContactSection() {
  return (
    <div data-scroll-anchor className="terrain-accent w-full max-w-6xl mx-auto px-5 md:px-8 py-28 flex flex-col items-start gap-6">
      <span className="text-zinc-400 font-mono text-xs tracking-[0.14em] uppercase">GATE E5 / CONTACT</span>
      <h2 className="text-4xl md:text-6xl font-medium tracking-[-0.04em] leading-[1.05] text-white text-balance">
        Get in touch
        <span className="block mt-3 text-xl md:text-2xl font-normal tracking-[-0.02em] leading-snug text-zinc-400">The inbox is open.</span>
      </h2>
      <p className="text-zinc-300 text-lg max-w-[65ch] leading-relaxed text-pretty">
        Have a project in mind, want to collaborate, or just say hello?
      </p>
      <a
        href="/contact"
        className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-black font-medium px-5 py-3 rounded-sm transition-colors">
        Send a message
        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
      </a>
    </div>
  );
}
