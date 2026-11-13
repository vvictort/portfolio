import React from "react";
import { cn } from "../../utils";

// Flight-deck building blocks shared by every section.
// A panel draws hairline dividers by laying cells over a 1px-gap white/10 grid.
// minmax(0,1fr): without it the track grows to the title bar's min-content and overflows on phones.
export const deckPanel = "grid grid-cols-[minmax(0,1fr)] gap-px bg-white/10 border border-white/10 rounded-sm overflow-hidden";
export const deckCell = "bg-[#050505]";

const tones = {
  primary: "text-primary bg-primary",
  green: "text-green-400 bg-green-400",
  sky: "text-sky-400 bg-sky-400",
  muted: "text-zinc-400 bg-zinc-400",
};

export function DeckBar({
  title,
  shortTitle,
  status,
  tone = "primary",
  className,
}: {
  title: string;
  /** Shown below the sm breakpoint so phones get a whole title, not an ellipsis. */
  shortTitle?: string;
  status?: string;
  tone?: keyof typeof tones;
  className?: string;
}) {
  const [text, dot] = tones[tone].split(" ");
  return (
    <div
      className={cn(
        deckCell,
        "px-5 md:px-6 h-11 flex items-center justify-between gap-4 font-mono text-xs uppercase tracking-[0.14em]",
        className,
      )}>
      <div className="flex items-center gap-4 min-w-0">
        <span aria-hidden="true" className="flex gap-1.5 shrink-0">
          {[0, 1, 2].map((d) => (
            <span key={d} className="w-2 h-2 rounded-full bg-white/15" />
          ))}
        </span>
        <span className="text-zinc-300 truncate">
          {shortTitle ? (
            <>
              <span className="sm:hidden">{shortTitle}</span>
              <span className="hidden sm:inline">{title}</span>
            </>
          ) : (
            title
          )}
        </span>
      </div>
      {status && (
        <span className={cn("flex items-center gap-2 shrink-0", text)}>
          <span className={cn("w-1.5 h-1.5 rounded-full", dot)} />
          {status}
        </span>
      )}
    </div>
  );
}

export function DeckLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("font-mono text-xs uppercase tracking-[0.14em] text-zinc-400", className)}>{children}</span>
  );
}
