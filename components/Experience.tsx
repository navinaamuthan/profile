"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import SectionHead from "@/components/SectionHead";
import { experience } from "@/data/experience";
import CareerChart from "@/components/CareerChart";

export default function Experience() {
  const [open, setOpen] = useState<string | null>(`${experience[0].role}-${experience[0].company}`);

  return (
    <section id="experience" className="px-5 py-16 md:px-8 lg:py-20">
      <div className="mx-auto max-w-page">
        <SectionHead
          title="Five years, four lanes, two degrees"
          standfirst="Chennai to Dublin. The chart is the whole thing at a glance."
        />

        <CareerChart
          activeId={open}
          onPick={(id) => {
            setOpen((cur) => (cur === id ? null : id));
            document.getElementById(`row-${id.replace(/[^a-zA-Z0-9]+/g, "-")}`)?.scrollIntoView({
              behavior: "smooth",
              block: "center",
            });
          }}
        />

        <ol className="mt-12 border-t border-ink">
          {experience.map((e) => {
            const id = `${e.role}-${e.company}`;
            const isOpen = open === id;
            return (
              <li key={id} id={`row-${id.replace(/[^a-zA-Z0-9]+/g, "-")}`} className="row scroll-mt-28">
                <h3>
                  <button
                    type="button"
                    className="exp-row group grid w-full grid-cols-[1fr_auto] items-baseline gap-x-8 gap-y-2 py-6 text-left md:grid-cols-[8.5rem_minmax(0,1fr)_minmax(0,16rem)_auto]"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : id)}
                  >
                    <span className="ident order-2 md:order-none">
                      {e.period}
                      {e.location ? <span className="block">{e.location}</span> : null}
                    </span>
                    <span className="order-1 min-w-0 md:order-none">
                      <span className="block font-display text-[clamp(1.3rem,2.3vw,1.8rem)] font-bold tracking-tight">
                        {e.role}
                      </span>
                      <span className="mt-0.5 block text-base text-slate">{e.company}</span>
                    </span>
                    <span className="order-3 col-span-2 text-small text-slate md:order-none md:col-span-1">
                      {e.kpis?.join(" / ")}
                    </span>
                    <span
                      aria-hidden
                      className="order-1 self-center text-2xl font-light leading-none transition-transform duration-300 ease-out md:order-none"
                      style={{ transform: isOpen ? "rotate(45deg)" : "none" }}
                    >
                      +
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-x-8 pb-9 md:grid-cols-[8.5rem_minmax(0,1fr)]">
                        <div />
                        <div className="max-w-[68ch]">
                          <p className="text-lead leading-snug">{e.summary}</p>
                          <ul className="mt-5 space-y-2.5">
                            {e.points.map((p) => (
                              <li key={p.slice(0, 40)} className="grid grid-cols-[1.6rem_1fr] text-base text-slate">
                                <span aria-hidden className="mt-[0.72em] h-px w-3 bg-ink" />
                                {p}
                              </li>
                            ))}
                          </ul>
                          <p className="ident mt-5">{e.tools.join("  /  ")}</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
