"use client";

import { useState } from "react";
import { roleLanes } from "@/data/roles";
import { personal } from "@/data/personal";

export default function RoleFit() {
  const [active, setActive] = useState(roleLanes[0].id);
  const lane = roleLanes.find((l) => l.id === active) ?? roleLanes[0];

  return (
    <section id="fit" className="on-dark relative z-[2] bg-navy text-paper">
      <div className="mx-auto max-w-page px-6 py-20 md:px-10 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-16">
          <div>
            <p className="label flex items-center gap-3">
              <span className="text-marigold">01</span>
              <span aria-hidden className="h-px w-8 bg-paper/30" />
              <span>The 30-second read</span>
            </p>
            <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3.2rem)] font-medium leading-[1.04]">
              What are you <em className="italic text-marigold">hiring</em> for?
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-paper/65">
              Pick the role. I&apos;ll show you the three facts that matter for it.
            </p>

            <div role="tablist" aria-label="Role family" className="mt-8 grid grid-cols-2 gap-2 lg:grid-cols-1">
              {roleLanes.map((l, i) => (
                <button
                  key={l.id}
                  role="tab"
                  id={`tab-${l.id}`}
                  aria-selected={l.id === active}
                  aria-controls="fit-panel"
                  onClick={() => setActive(l.id)}
                  className="role-tab"
                >
                  <span className="label !text-[10.5px]">0{i + 1}</span>
                  <span className="mt-1 block text-[15px] font-semibold text-paper">{l.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div
            id="fit-panel"
            role="tabpanel"
            aria-labelledby={`tab-${lane.id}`}
            key={lane.id}
            className="swap-in min-w-0"
          >
            <p className="max-w-3xl font-display text-[clamp(1.5rem,2.6vw,2.15rem)] font-normal leading-snug text-paper">
              <span className="text-marigold">“</span>
              {lane.pitch}
              <span className="text-marigold">”</span>
            </p>

            <ol className="mt-10 grid gap-px overflow-hidden rounded-card border border-paper/15 bg-paper/15 md:grid-cols-3">
              {lane.proof.map((p) => (
                <li key={p.line} className="bg-navy p-6 lg:p-7">
                  <p className="font-display text-[clamp(2.2rem,3.6vw,3rem)] font-medium leading-none text-paper">
                    {p.stat}
                  </p>
                  <p className="mt-4 text-[14px] leading-relaxed text-paper/70">{p.line}</p>
                </li>
              ))}
            </ol>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="label">Proof to open</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {lane.work.map((w) => (
                    <a key={w.name} href={w.href} className="chip-dark transition-colors hover:border-marigold hover:text-marigold">
                      {w.name} ↘
                    </a>
                  ))}
                </div>
              </div>
              <div>
                <p className="label">Toolkit for this role</p>
                <p className="mt-3 text-[14px] leading-relaxed text-paper/75">{lane.tools.join(" · ")}</p>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-paper/15 pt-8">
              <a
                href={`mailto:${personal.email}?subject=${encodeURIComponent(lane.label + " role")}`}
                className="btn btn-marigold"
              >
                Talk to me about a {lane.short.toLowerCase()} role
                <span aria-hidden>→</span>
              </a>
              <a href={personal.resumeUrl} className="btn btn-ghost-dark">
                Download CV
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
