"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { roleLanes } from "@/data/roles";
import { personal } from "@/data/personal";

export default function RoleFit() {
  const [active, setActive] = useState(roleLanes[0].id);
  const lane = roleLanes.find((l) => l.id === active) ?? roleLanes[0];

  return (
    <section id="fit" className="border-y border-stone bg-sheet px-5 py-16 md:px-8 lg:py-20">
      <div className="mx-auto max-w-page">
        <div className="rule-top flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3 pt-5">
          <h2 className="text-[clamp(2.1rem,5vw,4rem)]">What are you hiring for?</h2>
          <p className="max-w-read text-base text-slate">
            Four lanes, same person. Pick one and the page answers with the three facts that decide it.
          </p>
        </div>

        <div role="tablist" aria-label="Role family" className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
          {roleLanes.map((l) => {
            const on = l.id === active;
            return (
              <button
                key={l.id}
                role="tab"
                id={`tab-${l.id}`}
                aria-selected={on}
                aria-controls="fit-panel"
                onClick={() => setActive(l.id)}
                className="relative pb-2 font-display text-[clamp(1.15rem,2.1vw,1.6rem)] font-bold tracking-tight transition-colors"
                style={{ color: on ? "var(--ink)" : "var(--slate)" }}
              >
                {l.label}
                {on && (
                  <motion.span
                    layoutId="fit-underline"
                    className="absolute inset-x-0 bottom-0 h-[3px] bg-ink"
                    transition={{ type: "spring", stiffness: 480, damping: 38 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={lane.id}
            id="fit-panel"
            role="tabpanel"
            aria-labelledby={`tab-${lane.id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 border-t border-ink pt-8"
          >
            <p className="max-w-[46ch] font-display text-[clamp(1.4rem,2.6vw,2.1rem)] font-bold leading-[1.12] tracking-tight">
              {lane.pitch}
            </p>

            <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-3">
              {lane.proof.map((p, i) => (
                <div key={p.line}>
                  <dt className="font-display text-[clamp(1.9rem,3.4vw,2.7rem)] font-bold leading-none tracking-tight">
                    {p.stat}
                    <motion.span
                      aria-hidden
                      className="mt-2 block h-[6px] origin-left bg-mark"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.55, delay: 0.12 + i * 0.09, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </dt>
                  <dd className="mt-3.5 text-small leading-relaxed text-slate">
                    {p.line}
                    <span className="ident mt-2 block">{p.source}</span>
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-stone pt-6">
              <p className="text-small text-slate">
                Proof:{" "}
                {lane.work.map((w, i) => (
                  <span key={w.name}>
                    <a href={w.href} className="font-medium text-ink underline-grow">
                      {w.name}
                    </a>
                    {i < lane.work.length - 1 ? ", " : ""}
                  </span>
                ))}
                . Tools: {lane.tools.join(", ")}.
              </p>
              <a
                href={`mailto:${personal.email}?subject=${encodeURIComponent(lane.label + " role")}`}
                className="btn btn-solid shrink-0"
              >
                Talk to me about {lane.short}
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
