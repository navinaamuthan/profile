"use client";

import { useEffect, useState } from "react";
import { personal } from "@/data/personal";

const links = [
  ["What I fit", "#fit"],
  ["Risk console", "#console"],
  ["Experience", "#experience"],
  ["Work", "#work"],
  ["Field notes", "#notes"],
];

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
        <a href="#top" className="font-display text-[1.05rem] font-bold tracking-tight">
          Navina Ganapathy Amuthan
        </a>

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
