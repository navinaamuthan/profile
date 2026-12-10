"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cases, tiers, type Tier } from "@/data/riskConsole";

const tierColour: Record<Tier, string> = {
  prohibited: "#FF5A3C",
  high: "#FFE24A",
  transparency: "#8FD8C6",
  minimal: "#9AA2AA",
};

const ease = [0.16, 1, 0.3, 1] as const;

export default function RiskConsole() {
  const [id, setId] = useState(cases[0].id);
  const [scanning, setScanning] = useState(false);
  const active = cases.find((c) => c.id === id) ?? cases[0];
  const tier = tiers[active.tier];

  useEffect(() => {
    setScanning(true);
    const t = setTimeout(() => setScanning(false), 640);
    return () => clearTimeout(t);
  }, [id]);

  return (
    <div className="console on-panel console-grid border border-ink">
      <div className="flex items-center justify-between gap-4 border-b border-paper/15 px-5 py-3">
        <p className="text-small font-semibold">EU AI Act risk console</p>
        <p className="ident !text-paper/45">Regulation 2024/1689</p>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)_minmax(0,20rem)]">
        {/* the systems you can put through it */}
        <div className="border-b border-paper/15 p-3 lg:border-b-0 lg:border-r">
          <p className="px-2 pb-2 text-micro text-paper/55">Pick a system to classify</p>
          <ul className="grid gap-1 sm:grid-cols-2 lg:grid-cols-1">
            {cases.map((c) => {
              const on = c.id === active.id;
              return (
                <li key={c.id}>
                  <button
                    onClick={() => setId(c.id)}
                    aria-pressed={on}
                    className={`w-full px-2.5 py-2 text-left text-small transition-colors ${
                      on ? "bg-mark font-semibold text-ink" : "text-paper/75 hover:bg-paper/10"
                    }`}
                  >
                    {c.system}
                    <span className={`block text-micro ${on ? "text-ink/70" : "text-paper/40"}`}>
                      {c.context}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* the verdict */}
        <div
          className={`scan border-b border-paper/15 p-5 lg:border-b-0 lg:border-r lg:p-7 ${
            scanning ? "is-scanning" : ""
          }`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease }}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1">
                <p
                  className="font-display text-[clamp(2.1rem,4vw,3.1rem)] font-bold leading-none"
                  style={{ color: tierColour[active.tier] }}
                >
                  {tier.name}
                </p>
                <p className="ident !text-paper/55">{active.basis}</p>
              </div>

              <div className="mt-5 h-1.5 w-full bg-paper/10">
                <motion.div
                  className="tier-bar h-full"
                  style={{ background: tierColour[active.tier] }}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: tier.weight / 100 }}
                  transition={{ duration: 0.7, ease }}
                />
              </div>
              <p className="mt-3 text-small text-paper/70">{tier.gloss}</p>

              <p className="mt-7 text-micro text-paper/50">What this obliges you to do</p>
              <ul className="mt-2.5 space-y-2">
                {active.obligations.map((o) => (
                  <li key={o} className="grid grid-cols-[1.2rem_1fr] text-small text-paper/85">
                    <span aria-hidden style={{ color: tierColour[active.tier] }}>
                      &#9656;
                    </span>
                    {o}
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* her call, and where it sits on the scale */}
        <div className="flex flex-col p-5 lg:p-7">
          <figure className="flex-1">
            <figcaption className="text-micro text-paper/50">What I would do first</figcaption>
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={active.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28, ease }}
                className="mt-2.5 font-display text-[1.1rem] font-bold leading-snug tracking-tight text-paper"
              >
                {active.firstMove}
              </motion.blockquote>
            </AnimatePresence>
          </figure>

          <div className="mt-8 border-t border-paper/15 pt-4">
            <p className="text-micro text-paper/55">The Act&apos;s four tiers</p>
            <ul className="mt-3 space-y-2">
              {(Object.keys(tiers) as Tier[]).map((t) => {
                const on = t === active.tier;
                return (
                  <li key={t} className="flex items-baseline gap-2.5">
                    <span
                      aria-hidden
                      className="h-2.5 w-2.5 shrink-0 translate-y-[1px] transition-opacity duration-300"
                      style={{ background: tierColour[t], opacity: on ? 1 : 0.28 }}
                    />
                    <span
                      className="text-small transition-colors duration-300"
                      style={{ color: on ? "var(--paper)" : "rgba(250,250,248,0.4)" }}
                    >
                      {tiers[t].name}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      <p className="border-t border-paper/15 px-5 py-3 text-micro text-paper/50">
        Simplified from the Act&apos;s own tiers, built on the source material behind{" "}
        <a href="/projects#work-aief" className="text-mark underline-grow">
          AIEF
        </a>
        , my MSc dissertation.
      </p>
    </div>
  );
}
