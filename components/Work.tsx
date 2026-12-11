"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import SectionHead from "@/components/SectionHead";
import { projects, type Project } from "@/data/projects";
import { projectId } from "@/lib/slug";
import { schematics } from "@/components/schematics";
import Tilt from "@/components/Tilt";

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

  useEffect(() => {
    const pickFromHash = () => {
      const hit = all.find((x) => `#${projectId(x.name)}` === window.location.hash);
      if (hit) {
        setName(hit.name);
        document.getElementById("work")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
    pickFromHash();
    window.addEventListener("hashchange", pickFromHash);
    return () => window.removeEventListener("hashchange", pickFromHash);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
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
    <section id="work" className="on-panel relative overflow-hidden bg-panel px-5 py-14 text-paper md:px-8 lg:py-18">
      <span aria-hidden className="console-grid pointer-events-none absolute inset-0 opacity-70" />
      <div className="relative mx-auto max-w-page">
        <SectionHead
          dark
          title="Things I built"
          standfirst="Pick one on the left. Every build opens three ways."
        />

        <div className="mt-10 grid border border-paper/20 bg-panel/80 backdrop-blur-sm lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)]">
          {/* index */}
          <nav className="border-b border-paper/20 lg:border-b-0 lg:border-r" aria-label="Projects">
            <ul>
              {all.map((x, i) => {
                const on = x.name === p.name;
                return (
                  <li key={x.name} id={projectId(x.name)} className="scroll-mt-28">
                    {i === deep.length && (
                      <p className="ident border-y border-paper/20 bg-paper/[0.04] px-4 py-1.5 !text-paper/45">Also shipped</p>
                    )}
                    <button
                      onClick={() => pick(x.name)}
                      aria-current={on}
                      className={`relative flex w-full items-baseline justify-between gap-3 px-4 py-3 text-left transition-colors ${
                        on ? "bg-mark text-ink" : "text-paper/80 hover:bg-paper/[0.07]"
                      }`}
                    >
                      <span className="font-display text-[1.05rem] font-bold tracking-tight">{x.name}</span>
                      <span className={`ident ${on ? "!text-ink/60" : "!text-paper/40"}`}>
                        {x.tag.split(",")[0]}
                      </span>
                      {on && (
                        <motion.span
                          layoutId="work-cursor"
                          className="absolute inset-y-0 left-0 w-[3px] bg-ink"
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
          <div className="min-w-0 p-5 lg:p-8">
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
                  <p className="ident !text-paper/50">{p.tag}</p>
                </div>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {p.metrics.map((m) => (
                    <li key={m} className="border border-ink bg-mark px-2.5 py-1 text-[12.5px] font-semibold">
                      {m}
                    </li>
                  ))}
                </ul>

                {Schematic ? (
                  <Tilt max={4} lift={10} className="mt-6">
                    <div className="tilt-sheen border border-paper/25 bg-sheet p-4 shadow-[0_28px_60px_-30px_rgba(0,0,0,0.9)]">
                      <Schematic />
                    </div>
                  </Tilt>
                ) : null}

                <div role="tablist" className="mt-6 flex flex-wrap gap-x-6 border-b border-paper/20">
                  {views.map((v) => (
                    <button
                      key={v}
                      role="tab"
                      aria-selected={v === active}
                      onClick={() => setView(v)}
                      className="relative pb-2.5 text-small font-semibold transition-colors"
                      style={{ color: v === active ? "var(--mark)" : "rgba(243,234,214,0.55)" }}
                    >
                      {labels[v]}
                      {v === active && (
                        <motion.span
                          layoutId={`view-${p.name}`}
                          className="absolute inset-x-0 -bottom-px h-[2px] bg-mark"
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
                        <p className="text-lead leading-snug text-paper">{p.problem}</p>
                        <p className="text-base text-paper/70">{p.solution}</p>
                      </div>
                    )}
                    {active === "architecture" && (
                      <div className="max-w-[68ch]">
                        <p className="text-base text-paper/70">{p.architecture}</p>
                        <p className="ident mt-4 !text-paper/50">{p.tech.join("  /  ")}</p>
                      </div>
                    )}
                    {active === "tradeoffs" && (
                      <ol className="max-w-[68ch] space-y-3.5">
                        {p.decisions?.map((d, i) => (
                          <li key={d} className="grid grid-cols-[2.2rem_1fr] text-base text-paper/85">
                            <span className="ident pt-1 !text-mark">{String(i + 1).padStart(2, "0")}</span>
                            <span>{d}</span>
                          </li>
                        ))}
                      </ol>
                    )}
                  </motion.div>
                </AnimatePresence>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-paper/20 pt-5">
                  <p className="max-w-[46ch] font-display text-[1.05rem] font-bold leading-snug tracking-tight text-paper">
                    {p.lesson}
                  </p>
                  <p className="flex shrink-0 gap-5 text-small font-semibold">
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer" className="link-dark">
                        Visit it
                      </a>
                    )}
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noopener noreferrer" className="link-dark">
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
