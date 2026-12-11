"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import { bloom } from "@/lib/bloom";


const rows = [
  ["/skills", "Skills", "The toolkit, and where each tool was proved"],
  ["/console", "Risk console", "Classify a system under the EU AI Act"],
  ["/writing", "Writing", "Longer arguments about governing AI"],
  ["/about", "About", "How I work, and the roles I fit"],
] as const;

function Row({ href, label, note }: { href: string; label: string; note: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const router = useRouter();
  return (
    <a
      ref={ref}
      href={href}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey) return;
        e.preventDefault();
        if (ref.current) bloom(ref.current, href, router.push, "#26190F");
      }}
      className="group relative grid grid-cols-[1fr_auto] items-baseline gap-6 overflow-hidden border-b border-ink py-7 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)_auto]"
    >
      <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-500 ease-out group-hover:scale-y-100" />
      <span className="relative font-display text-[clamp(2rem,4.4vw,3.8rem)] font-bold leading-none tracking-tight transition-colors duration-300 group-hover:translate-x-3 group-hover:text-paper" style={{ transitionProperty: "color, transform" }}>
        {label}
      </span>
      <span className="relative hidden text-base text-slate transition-colors duration-300 group-hover:text-paper/70 md:block">{note}</span>
      <svg viewBox="0 0 16 16" className="relative h-6 w-6 transition-all duration-300 group-hover:-rotate-45 group-hover:text-paper" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
        <path d="M2 8h11M9 4l4 4-4 4" />
      </svg>
    </a>
  );
}

export default function Explore() {
  return (
    <section className="px-6 py-28 md:px-10 lg:py-36">
      <div className="mx-auto max-w-page">
        <p className="fell text-[1.1rem] text-maroon">Keep exploring</p>
        <div className="mt-8 border-t border-ink">
          {rows.map(([href, label, note]) => (
            <Row key={href} href={href} label={label} note={note} />
          ))}
        </div>
      </div>
    </section>
  );
}
