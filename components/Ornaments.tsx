/**
 * Small, plain ornaments: the kind of rules and marks a printer would set,
 * nothing more decorative than that.
 */

/** A printer's double rule with a small centre diamond. */
export function Fleuron({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 text-ink/35 ${className}`} aria-hidden>
      <span className="h-[3px] flex-1 border-y border-current" />
      <span className="h-1.5 w-1.5 rotate-45 bg-current" />
      <span className="h-[3px] flex-1 border-y border-current" />
    </div>
  );
}

/** A plain corner bracket, for framed panels. */
export function Corner({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M2 30V2h28" />
    </svg>
  );
}

/** A blind-embossed monogram, pressed into the cover. */
export function Monogram({ className = "" }: { className?: string }) {
  return (
    <span className={`relative inline-flex h-24 w-20 items-center justify-center rounded-[50%] border-2 border-black/25 shadow-[inset_0_2px_3px_rgba(0,0,0,0.45),0_1px_0_rgba(255,220,170,0.12)] ${className}`} aria-hidden>
      <span className="font-display text-[1.9rem] font-semibold italic text-black/30 [text-shadow:0_1px_0_rgba(255,220,170,0.18),0_-1px_1px_rgba(0,0,0,0.5)]">NA</span>
    </span>
  );
}
