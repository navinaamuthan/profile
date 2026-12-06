"use client";

import { useEffect, useState } from "react";
import { personal } from "@/data/personal";

const links = [
  ["Work history", "#experience"],
  ["Projects", "#work"],
  ["Skills", "#toolkit"],
  ["Track record", "#record"],
  ["Gallery", "#gallery"],
];

function Social({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="flex h-8 w-8 items-center justify-center border border-ink transition-colors hover:bg-mark"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
        {children}
      </svg>
    </a>
  );
}

export default function SiteHeader() {
  const [solid, setSolid] = useState(false);
  const [mac, setMac] = useState(true);

  useEffect(() => {
    setMac(/Mac|iPhone|iPad/.test(navigator.platform));
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`no-print fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? "border-b border-stone bg-paper/90 backdrop-blur" : ""
      }`}
    >
      <div className="mx-auto flex h-16 max-w-page items-center justify-between gap-6 px-5 md:px-8">
        <div className="flex items-center gap-2">
          <Social href={personal.linkedin} label="LinkedIn">
            <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3v-11zm6.5 0h3.8v1.5h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4v-11z" />
          </Social>
          <Social href={personal.github} label="GitHub">
            <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
          </Social>
          <a href="#top" className="ml-2 font-display text-[1.05rem] font-bold tracking-tight">
            <span className="hidden sm:inline">Navina Ganapathy Amuthan</span>
            <span className="sm:hidden">Navina</span>
          </a>
        </div>

        <nav aria-label="Sections" className="hidden items-center gap-7 lg:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="text-small font-medium text-slate hover:text-ink">
              <span className="underline-grow">{label}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <p className="ident hidden xl:block">
            Dublin, available now
          </p>
          <span className="hidden items-center gap-1 md:flex" aria-hidden>
            <span className="kbd">{mac ? "⌘" : "Ctrl"}</span>
            <span className="kbd">K</span>
          </span>
          <a href={personal.resumeUrl} className="btn btn-solid !py-2 !px-4 text-small">
            CV
          </a>
        </div>
      </div>
    </header>
  );
}
