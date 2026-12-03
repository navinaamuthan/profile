"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);
import SectionHead from "@/components/SectionHead";
import { projects, type Project } from "@/data/projects";
import { projectId } from "@/lib/slug";
import { schematics } from "@/components/schematics";

type View = "product" | "architecture" | "tradeoffs";

function Entry({ p, lead }: { p: Project; lead: boolean }) {
  const available: View[] = [
    "product",
    ...(p.architecture ? (["architecture"] as View[]) : []),
    ...(p.decisions?.length ? (["tradeoffs"] as View[]) : []),
  ];
  const [view, setView] = useState<View>("product");
  const Schematic = schematics[p.name];
  const lesson = useRef<HTMLParagraphElement>(null);

  useGSAP(() => {
    if (!lead || !lesson.current) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      ScrollTrigger.create({
        trigger: lesson.current,
        start: "top 78%",
        once: true,
        onEnter: () => lesson.current?.querySelector(".lesson-mark")?.classList.add("is-marked"),
      });
    });
    mm.add("(prefers-reduced-motion: reduce)", () => {
      lesson.current?.querySelector(".lesson-mark")?.classList.add("is-marked");
    });
    return () => mm.revert();
  }, [lead]);

  const labels: Record<View, string> = {
    product: "What it does",
    architecture: "How it is built",
    tradeoffs: "What it cost",
  };

  return (
    <article id={projectId(p.name)} className="row scroll-mt-24 py-10 lg:py-14">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-16">
        <div>
          <h3 className={lead ? "text-[clamp(2.6rem,6vw,4.4rem)]" : "text-[clamp(1.9rem,3.4vw,2.6rem)]"}>
            {p.name}
          </h3>
          <p className="ident mt-2">{p.tag}</p>
          <p className="mt-4 max-w-[34ch] text-base text-slate">{p.summary}</p>

          <ul className="mt-5 space-y-1">
            {p.metrics.map((m) => (
              <li key={m} className="text-small font-medium">
                {m}
              </li>
            ))}
          </ul>

          <p className="mt-5 flex gap-5 text-small font-semibold">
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

        <div className="min-w-0">
          <div role="tablist" aria-label={`${p.name} views`} className="flex flex-wrap gap-x-6 gap-y-2 border-b border-stone">
            {available.map((v) => (
              <button
                key={v}
                role="tab"
                aria-selected={v === view}
                onClick={() => setView(v)}
                className="relative pb-2.5 text-small font-semibold transition-colors"
                style={{ color: v === view ? "var(--ink)" : "var(--slate)" }}
              >
                {labels[v]}
                {v === view && (
                  <motion.span
                    layoutId={`tab-${p.name}`}
                    className="absolute inset-x-0 -bottom-px h-[2px] bg-ink"
                    transition={{ type: "spring", stiffness: 500, damping: 40 }}
                  />
                )}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              className="pt-6"
            >
              {view === "product" && (
                <div className="max-w-[70ch] space-y-4">
                  <p className="text-lead leading-snug">{p.problem}</p>
                  <p className="text-base text-slate">{p.solution}</p>
                </div>
              )}

              {view === "architecture" && (
                <div>
                  {Schematic ? (
                    <div className="mb-6 border border-stone bg-sheet p-4 sm:p-6">
                      <Schematic />
                    </div>
                  ) : null}
                  <p className="max-w-[70ch] text-base text-slate">{p.architecture}</p>
                  <ul className="mt-6 flex flex-wrap gap-x-1 gap-y-2">
                    {p.tech.map((t, i) => (
                      <li key={t} className="text-small">
                        <span className="font-medium">{t}</span>
                        {i < p.tech.length - 1 && <span className="px-2 text-stone">/</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {view === "tradeoffs" && (
                <ol className="max-w-[70ch] space-y-5">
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

          <p
            ref={lesson}
            className="mt-8 max-w-[52ch] border-t border-stone pt-5 font-display text-lead font-bold leading-snug tracking-tight"
          >
            {lead ? <span className="mark-text lesson-mark">{p.lesson}</span> : p.lesson}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  const deep = projects.filter((p) => p.flagship || p.featured);
  const rest = projects.filter((p) => !p.flagship && !p.featured);

  return (
    <section id="work" className="px-5 py-16 md:px-8 lg:py-20">
      <div className="mx-auto max-w-page">
        <SectionHead
          title="Things I built"
          standfirst="Each one opens three ways: what it does, how it is built, what it cost me."
        />

        <div className="mt-12 border-t border-ink">
          {deep.map((p, i) => (
            <Entry key={p.name} p={p} lead={i === 0} />
          ))}
        </div>

        <div className="mt-14">
          <h3 className="text-xl">Also shipped</h3>
          <ul className="mt-5 border-t border-ink">
            {rest.map((p) => (
              <li
                key={p.name}
                id={projectId(p.name)}
                className="row grid scroll-mt-24 gap-x-10 gap-y-2 py-5 md:grid-cols-[13rem_minmax(0,1fr)_auto] md:items-baseline"
              >
                <div>
                  <h4 className="font-display text-lg font-bold tracking-tight">{p.name}</h4>
                  <p className="ident">{p.tag}</p>
                </div>
                <p className="max-w-[62ch] text-base text-slate">{p.summary}</p>
                <p className="flex gap-5 text-small font-semibold">
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noopener noreferrer" className="underline-grow">
                      Visit
                    </a>
                  )}
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noopener noreferrer" className="underline-grow">
                      Code
                    </a>
                  )}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
