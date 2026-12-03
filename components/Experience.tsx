"use client";

import { useState } from "react";
import Section from "@/components/Section";
import { experience } from "@/data/experience";

export default function Experience() {
  const [open, setOpen] = useState<string | null>(`${experience[0].role}-${experience[0].company}`);

  return (
    <Section
      id="experience"
      index="02"
      label="Experience"
      title={
        <>
          Five years of shipping, <em className="italic text-accent">numbers first.</em>
        </>
      }
      intro="Product, enterprise delivery, consulting and research across Chennai, Coimbatore, Bangalore and Dublin. Open any role for the detail."
    >
      <ol className="border-t border-ink">
        {experience.map((e) => {
          const id = `${e.role}-${e.company}`;
          const isOpen = open === id;
          return (
            <li key={id} className="border-b border-line">
              <button
                type="button"
                className="exp-row group grid w-full grid-cols-[1fr_auto] items-start gap-x-6 gap-y-3 py-7 text-left md:grid-cols-[10rem_minmax(0,1fr)_auto_auto] md:items-center"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : id)}
              >
                <span className="order-2 col-span-2 md:order-none md:col-span-1">
                  <span className="label block !text-ink/70">{e.period}</span>
                  {e.location ? <span className="label mt-1 block !text-[10.5px]">{e.location}</span> : null}
                </span>
                <span className="order-1 min-w-0 md:order-none">
                  <span className="block font-display text-[clamp(1.35rem,2.2vw,1.75rem)] font-medium leading-tight transition-colors group-hover:text-accent">
                    {e.role}
                  </span>
                  <span className="mt-1 block text-[15px] text-muted">{e.company}</span>
                </span>
                <span className="order-3 col-span-2 flex flex-wrap gap-2 md:order-none md:col-span-1 md:justify-end">
                  {e.kpis?.map((k) => (
                    <span key={k} className="rounded-full bg-accent/[0.08] px-3 py-1 text-[12.5px] font-semibold text-accent">
                      {k}
                    </span>
                  ))}
                </span>
                <span
                  className="expand-btn order-1 md:order-none"
                  style={{ transform: isOpen ? "rotate(45deg)" : undefined }}
                  aria-hidden
                >
                  +
                </span>
              </button>
              {isOpen && (
                <div className="swap-in grid gap-6 pb-10 md:grid-cols-[10rem_minmax(0,1fr)]">
                  <div />
                  <div className="max-w-3xl">
                    <p className="text-[17px] leading-relaxed text-ink">{e.summary}</p>
                    <ul className="mt-5 space-y-3 text-[15px] leading-relaxed text-ink/80">
                      {e.points.map((p) => (
                        <li key={p.slice(0, 48)} className="grid grid-cols-[1.25rem_1fr]">
                          <span className="text-marigold" aria-hidden>
                            ✦
                          </span>
                          {p}
                        </li>
                      ))}
                    </ul>
                    <p className="label mt-6">{e.tools.join("  ·  ")}</p>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
