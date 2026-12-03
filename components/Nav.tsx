"use client";

import { useEffect, useState } from "react";
import { personal } from "@/data/personal";

const links = [
  { href: "#fit", label: "Fit" },
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#principles", label: "How I work" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(window.scrollY > 24);
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "border-b border-line/80 bg-paper/85 backdrop-blur-md" : "bg-transparent"
      }`}
      aria-label="Primary"
    >
      <div className="mx-auto flex h-16 max-w-page items-center justify-between gap-6 px-6 md:px-10">
        <a href="#top" className="group flex items-center gap-3" aria-label="Back to top">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink font-display text-[15px] italic text-paper transition-colors group-hover:bg-accent">
            n<span className="text-marigold">.</span>
          </span>
          <span className="hidden text-sm font-semibold tracking-tight sm:block">
            Navina Ganapathy Amuthan
          </span>
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="link-quiet text-sm font-medium text-ink/80">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <span className="hidden items-center gap-2 text-xs font-medium text-muted lg:flex">
            <span className="pulse-dot" aria-hidden />
            Open to roles
          </span>
          <a href={personal.resumeUrl} className="btn btn-primary !px-4 !py-2.5 text-[13px]">
            CV
            <span aria-hidden>↓</span>
          </a>
        </div>
      </div>
      <div
        aria-hidden
        className="h-[2px] origin-left bg-marigold transition-transform duration-150"
        style={{ transform: `scaleX(${progress})` }}
      />
    </nav>
  );
}
