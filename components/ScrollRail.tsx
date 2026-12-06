"use client";

import { useEffect, useState } from "react";

const marks = [
  ["top", "Home"],
  ["experience", "Work history"],
  ["work", "Projects"],
  ["toolkit", "Skills"],
  ["record", "Track record"],
  ["fit", "What I fit"],
  ["craft", "How I work"],
  ["notes", "Writing"],
  ["console", "Risk console"],
  ["gallery", "Gallery"],
  ["contact", "Contact"],
];

export default function ScrollRail() {
  const [active, setActive] = useState("top");
  const [p, setP] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setP(max > 0 ? window.scrollY / max : 0);
      const mid = window.innerHeight * 0.4;
      let current = "top";
      for (const [id] of marks) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= mid) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      aria-label="Page position"
      className="no-print fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 2xl:block"
    >
      <p className="ident mb-3 tabular-nums">{String(Math.round(p * 100)).padStart(2, "0")}</p>
      <ul className="space-y-2.5">
        {marks.map(([id, label]) => {
          const on = id === active;
          return (
            <li key={id}>
              <a href={`#${id}`} className="group flex items-center gap-2.5" aria-current={on ? "true" : undefined}>
                <span
                  aria-hidden
                  className={`block h-[2px] transition-all duration-300 ${
                    on ? "w-7 bg-ink" : "w-3.5 bg-stone group-hover:w-5 group-hover:bg-slate"
                  }`}
                />
                <span
                  className={`ident whitespace-nowrap opacity-0 transition-opacity duration-200 group-hover:opacity-100 ${
                    on ? "!text-ink" : ""
                  }`}
                >
                  {label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
