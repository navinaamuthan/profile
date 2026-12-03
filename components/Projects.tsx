"use client";

import { useState } from "react";
import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import { projects, type Project } from "@/data/projects";
import { projectId } from "@/lib/slug";

function Links({ p, dark = false }: { p: Project; dark?: boolean }) {
  const cls = dark ? "link-dark" : "link";
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold">
      {p.live && (
        <a href={p.live} className={`${cls} arrow-link`} target="_blank" rel="noopener noreferrer">
          Live<span className="arrow" aria-hidden>↗</span>
        </a>
      )}
      {p.github && (
        <a href={p.github} className={`${cls} arrow-link`} target="_blank" rel="noopener noreferrer">
          Code<span className="arrow" aria-hidden>↗</span>
        </a>
      )}
    </div>
  );
}

function Flagship({ p }: { p: Project }) {
  return (
    <article id={projectId(p.name)} className="on-dark scroll-mt-24 overflow-hidden rounded-card bg-navy text-paper">
      <div className="grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div className="p-8 lg:p-12">
          <p className="label !text-marigold">Flagship · {p.tag}</p>
          <h3 className="mt-5 font-display text-[clamp(3rem,7vw,5.5rem)] font-normal leading-none">{p.name}</h3>
          <p className="mt-5 max-w-lg font-display text-xl leading-snug text-paper/90">{p.summary}</p>
          <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-paper/70">{p.problem}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {p.metrics.map((m) => (
              <span key={m} className="rounded-full bg-marigold px-3 py-1 text-[12.5px] font-semibold text-ink">
                {m}
              </span>
            ))}
          </div>
          <div className="mt-8">
            <Links p={p} dark />
          </div>
        </div>
        <div className="border-t border-paper/15 bg-navy2 p-8 lg:border-l lg:border-t-0 lg:p-12">
          <p className="label">Key decisions</p>
          <ol className="mt-5 space-y-5">
            {p.decisions?.map((d, i) => (
              <li key={d} className="grid grid-cols-[2rem_1fr] text-[15px] leading-relaxed text-paper/85">
                <span className="font-display text-lg italic text-marigold">{i + 1}</span>
                {d}
              </li>
            ))}
          </ol>
          <p className="label mt-10">Built with</p>
          <p className="mt-3 text-[14px] leading-relaxed text-paper/70">{p.tech.join(" · ")}</p>
          <p className="mt-10 border-t border-paper/15 pt-6 font-display text-lg italic leading-snug text-paper">
            “{p.lesson}”
          </p>
        </div>
      </div>
    </article>
  );
}

function CaseCard({ p }: { p: Project }) {
  const [open, setOpen] = useState(false);
  return (
    <article id={projectId(p.name)} className="card card-hover flex scroll-mt-24 flex-col p-7">
      <p className="label !text-accent">{p.tag}</p>
      <h3 className="mt-4 font-display text-[2rem] font-medium leading-none">{p.name}</h3>
      <p className="mt-3 text-[15px] leading-relaxed text-ink/80">{p.summary}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {p.metrics.slice(0, 3).map((m) => (
          <span key={m} className="rounded-full bg-accent/[0.08] px-3 py-1 text-[12.5px] font-semibold text-accent">
            {m}
          </span>
        ))}
      </div>
      {open && (
        <div className="swap-in mt-6 space-y-4 border-t border-line pt-5 text-[14.5px] leading-relaxed">
          <p>
            <span className="label mb-1 block">Problem</span>
            {p.problem}
          </p>
          <p>
            <span className="label mb-1 block">What I built</span>
            {p.solution}
          </p>
          <p className="label">{p.tech.join(" · ")}</p>
        </div>
      )}
      <p className="mt-6 font-display text-[17px] italic leading-snug text-ink/90">“{p.lesson}”</p>
      <div className="mt-auto flex items-center justify-between gap-4 pt-6">
        <Links p={p} />
        <button
          type="button"
          className="text-sm font-semibold text-accent"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Less" : "Case study"} {open ? "−" : "+"}
        </button>
      </div>
    </article>
  );
}

export default function Projects() {
  const flagship = projects.find((p) => p.flagship);
  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.flagship && !p.featured);

  return (
    <Section
      id="work"
      index="03"
      label="Selected work"
      title={
        <>
          Things I built to prove <em className="italic text-accent">a point.</em>
        </>
      }
      intro="Each project started with a question nobody had answered well. Each one ends with a lesson I now bring to every team."
    >
      {flagship && (
        <Reveal>
          <Flagship p={flagship} />
        </Reveal>
      )}

      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {featured.map((p, i) => (
          <Reveal key={p.name} delay={i * 80} className="h-full">
            <CaseCard p={p} />
          </Reveal>
        ))}
      </div>

      <div className="mt-16">
        <p className="label">Also shipped</p>
        <ul className="mt-4 border-t border-ink">
          {more.map((p) => (
            <li
              key={p.name}
              id={projectId(p.name)}
              className="grid scroll-mt-24 gap-2 border-b border-line py-6 md:grid-cols-[14rem_minmax(0,1fr)_auto] md:items-baseline md:gap-8"
            >
              <div>
                <h3 className="font-display text-xl font-medium">{p.name}</h3>
                <p className="label mt-1">{p.tag}</p>
              </div>
              <p className="max-w-2xl text-[15px] leading-relaxed text-ink/80">
                {p.summary} <span className="text-muted">{p.metrics.join(" · ")}</span>
              </p>
              <Links p={p} />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
