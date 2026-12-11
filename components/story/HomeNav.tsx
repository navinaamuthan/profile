"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { personal } from "@/data/personal";

const links = [
  ["Work", "/work"],
  ["Projects", "/projects"],
  ["Track record", "/record"],
  ["Gallery", "/gallery"],
];

const LI =
  "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3v-11zm6.5 0h3.8v1.5h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4v-11z";
const GH =
  "M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z";

export default function HomeNav({ fixed = true }: { fixed?: boolean }) {
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);

  // hide while reading down, come back on the way up
  useEffect(() => {
    if (!fixed) return;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 40);
      setHidden(y > 500 && y > last.current);
      last.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [fixed]);

  return (
    <header
      className={`${fixed ? "fixed" : "absolute"} inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-300 ${
        solid ? "temple-edge border-b border-stone bg-paper/95" : "border-b border-transparent"
      } ${hidden ? "-translate-y-full" : ""}`}
    >
      <div className="mx-auto flex h-16 max-w-page items-center justify-between gap-6 px-6 md:px-10">
        <div className="flex items-center gap-4">
          <Link href="/" className="font-display text-[1.15rem] font-semibold tracking-tight">
            Navina Ganapathy Amuthan
          </Link>
          <span className="flex items-center gap-3.5 text-ink/75">
            {[
              [personal.linkedin, "LinkedIn", LI],
              [personal.github, "GitHub", GH],
            ].map(([href, label, d]) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className="transition-colors hover:text-ink">
                <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="currentColor" aria-hidden>
                  <path d={d} />
                </svg>
              </a>
            ))}
          </span>
        </div>
        <nav aria-label="Pages" className="flex items-center gap-7">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="hidden text-small font-medium text-slate transition-colors hover:text-ink lg:block">
              {label}
            </Link>
          ))}
          <Link href="/projects" className="hidden text-small font-semibold text-maroon underline-grow md:block lg:hidden">
            Casebook
          </Link>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("open-palette"))}
            className="hidden items-center gap-2 border border-ink/25 px-2.5 py-1 text-small text-slate transition-colors hover:border-ink hover:text-ink md:inline-flex"
            aria-label="Search everything"
          >
            Search <kbd className="kbd !h-[18px] !min-w-[18px] !text-[10px]">&#8984;K</kbd>
          </button>
          <a href={personal.resumeUrl} className="btn btn-solid !px-3.5 !py-1.5 text-small">
            CV
          </a>
        </nav>
      </div>
    </header>
  );
}
