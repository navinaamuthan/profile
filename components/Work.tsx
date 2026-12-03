"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import SectionHead from "@/components/SectionHead";
import { projects, type Project } from "@/data/projects";
import { projectId } from "@/lib/slug";
import { schematics } from "@/components/schematics";

type View = "product" | "architecture" | "tradeoffs";
const ease = [0.16, 1, 0.3, 1] as const;

const labels: Record<View, string> = {
  product: "What it does",
  architecture: "How it is built",
  tradeoffs: "What it cost",
};

export default function Work() {
  const deep = projects.filter((p) => p.flagship || p.featured);
  const rest = projects.filter((p) => !p.flagship && !p.featured);
  const all = [...deep, ...rest];

  const [name, setName] = useState(all[0].name);
  const [view, setView] = useState<View>("product");
  const p: Project = all.find((x) => x.name === name) ?? all[0];
  const Schematic = schematics[p.name] as (() => JSX.Element) | undefined;

  const views: View[] = [
    "product",
    ...(p.architecture || Schematic ? (["architecture"] as View[]) : []),
    ...(p.decisions?.length ? (["tradeoffs"] as View[]) : []),
  ];
  const active = views.includes(view) ? view : "product";

  const pick = (n: string) => {
    setName(n);
    setView("product");
  };

  return (
    <section id="work" className="px-5 py-14 md:px-8 lg:py-18">
      <div className="mx-auto max-w-page">
        <SectionHead
          title="Things I built"
          standfirst="Pick one on the left. Every build opens three ways."
        />

        <div className="mt-10 grid border border-ink lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)]">
          {/* index */}
          <nav className="border-b border-ink bg-sheet lg:border-b-0 lg:border-r" aria-label="Projects">
            <ul>
              {all.map((x, i) => {
                const on = x.name === p.name;
                return (
                  <li key={x.name} id={projectId(x.name)} className="scroll-mt-28">
                    {i === deep.length && (
                      <p className="ident border-y border-stone bg-paper px-4 py-1.5">Also shipped</p>
                    )}
                    <button
                      onClick={() => pick(x.name)}
                      aria-current={on}
                      className={`relative flex w-full items-baseline justify-between gap-3 px-4 py-3 text-left transition-colors ${
                        on ? "bg-ink text-paper" : "hover:bg-stonedim"
                      }`}
                    >
                      <span className="font-display text-[1.05rem] font-bold tracking-tight">{x.name}</span>
                      <span className={`ident ${on ? "!text-paper/55" : ""}`}>
                        {x.tag.split(",")[0]}
                      </span>
                      {on && (
                        <motion.span
                          layoutId="work-cursor"
                          className="absolute inset-y-0 left-0 w-[3px] bg-mark"
                          transition={{ type: "spring", stiffness: 500, damping: 40 }}
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* detail */}
          <div className="min-w-0 bg-paper p-5 lg:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease }}
              >
                <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
                  <h3 className="text-[clamp(2.2rem,5vw,3.6rem)] leading-none">{p.name}</h3>
                  <p className="ident">{p.tag}</p>
                </div>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {p.metrics.map((m) => (
                    <li key={m} className="border border-ink bg-mark px-2.5 py-1 text-[12.5px] font-semibold">
                      {m}
                    </li>
                  ))}
                </ul>

                {Schematic ? (
                  <div className="mt-6 border border-stone bg-sheet p-4">
                    <Schematic />
                  </div>
                ) : null}

                <div role="tablist" className="mt-6 flex flex-wrap gap-x-6 border-b border-stone">
                  {views.map((v) => (
                    <button
                      key={v}
                      role="tab"
                      aria-selected={v === active}
                      onClick={() => setView(v)}
                      className="relative pb-2.5 text-small font-semibold transition-colors"
                      style={{ color: v === active ? "var(--ink)" : "var(--slate)" }}
                    >
                      {labels[v]}
                      {v === active && (
                        <motion.span
                          layoutId={`view-${p.name}`}
                          className="absolute inset-x-0 -bottom-px h-[2px] bg-ink"
                          transition={{ type: "spring", stiffness: 500, damping: 40 }}
                        />
                      )}
                    </button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22, ease }}
                    className="pt-5"
                  >
                    {active === "product" && (
                      <div className="max-w-[68ch] space-y-3">
                        <p className="text-lead leading-snug">{p.problem}</p>
                        <p className="text-base text-slate">{p.solution}</p>
                      </div>
                    )}
                    {active === "architecture" && (
                      <div className="max-w-[68ch]">
                        <p className="text-base text-slate">{p.architecture}</p>
                        <p className="ident mt-4">{p.tech.join("  /  ")}</p>
                      </div>
                    )}
                    {active === "tradeoffs" && (
                      <ol className="max-w-[68ch] space-y-3.5">
                        {p.decisions?.map((d, i) => (
                          <li key={d} className="grid grid-cols-[2.2rem_1fr] text-base">
                            <span className="ident pt-1">{String(i + 1).padStart(2, "0")}</span>
                            <span>{d}</span>
                          </li>
                        ))}
                      </ol>
                    )}
                  </motion.div>
                </AnimatePresence>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-stone pt-5">
                  <p className="max-w-[46ch] font-display text-[1.05rem] font-bold leading-snug tracking-tight">
                    {p.lesson}
                  </p>
                  <p className="flex shrink-0 gap-5 text-small font-semibold">
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer" className="underline-grow">
                        Visit it
                      </a>
                    )}
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noopener noreferrer" className="underline-grow">
                        Read the code
                      </a>
                    )}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
