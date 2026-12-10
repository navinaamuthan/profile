"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import BloomTile from "@/components/home/BloomTile";
import GraphWriter from "@/components/GraphWriter";
import { personal } from "@/data/personal";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { awards } from "@/data/awards";
import { gallery } from "@/data/gallery";
import { skillCategories } from "@/data/skills";
import { laneColour } from "@/data/chart";
import { projectId } from "@/lib/slug";

const facts = [
  ["MSc, Trinity College Dublin", "Distinction"],
  ["Start date", "Available now"],
  ["Valid visa", "No sponsorship needed"],
];

const provedSkills = skillCategories.flatMap((c) => c.skills.filter((s) => s.projects?.length).map((s) => s.name));
const totalSkills = skillCategories.reduce((n, c) => n + c.skills.length, 0);
const wins = awards.filter((a) => /winner|top 0\.5|awarded/i.test(a.outcome)).length;
const finals = awards.filter((a) => /finalist/i.test(a.outcome)).length;
const tierBars = [
  ["Prohibited", "#FF5A3C", 100],
  ["High risk", "#FFE24A", 72],
  ["Transparency", "#8FD8C6", 38],
  ["Minimal", "#9AA2AA", 12],
] as const;

function Social({ href, label, path }: { href: string; label: string; path: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="flex h-8 w-8 items-center justify-center border border-ink bg-paper transition-colors hover:bg-mark"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
        <path d={path} />
      </svg>
    </a>
  );
}

const LI =
  "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3v-11zm6.5 0h3.8v1.5h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4v-11z";
const GH =
  "M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z";

function TileHead({ title, meta, dark = false }: { title: string; meta?: string; dark?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <h2 className={`text-[clamp(1.05rem,1.45vw,1.4rem)] ${dark ? "text-paper" : ""}`}>{title}</h2>
      {meta ? <span className={`ident shrink-0 ${dark ? "!text-paper/50" : ""}`}>{meta}</span> : null}
    </div>
  );
}

export default function Bento({ preview = false }: { preview?: boolean }) {
  const [copied, setCopied] = useState(false);
  const [hoverProject, setHoverProject] = useState<string | null>(null);
  const roles = experience.filter((e) => e.span);
  const featured = projects.slice(0, 11);
  const hp = projects.find((p) => p.name === hoverProject) ?? projects[0];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${personal.email}`;
    }
  };

  return (
    <main
      aria-hidden={preview || undefined}
      className={`grid gap-3 bg-paper p-3 md:p-4 lg:h-[100svh] lg:min-h-[640px] lg:grid-cols-12 lg:grid-rows-4 ${
        preview ? "pointer-events-none" : ""
      }`}
    >
      {/* who */}
      <section className="flex flex-col border border-ink bg-sheet p-4 lg:col-span-4 lg:row-span-4 xl:p-5">
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            <Social href={personal.linkedin} label="LinkedIn" path={LI} />
            <Social href={personal.github} label="GitHub" path={GH} />
          </div>
          <span className="flex items-center gap-2 text-small font-semibold">
            <span className="pulse-dot" aria-hidden />
            Open to roles
          </span>
        </div>

        <div className="relative mt-4 min-h-[180px] flex-1">
          <span aria-hidden className="absolute inset-0 translate-x-[10px] translate-y-[10px] bg-mark" />
          <div className="absolute inset-0 overflow-hidden border border-ink">
            <Image
              src="/portrait.jpg"
              alt={`Portrait of ${personal.name}`}
              fill
              priority={!preview}
              sizes="(min-width: 1024px) 33vw, 90vw"
              className="object-cover object-[50%_22%]"
            />
          </div>
        </div>

        <p className="ident mt-6">Navina Ganapathy Amuthan, AI Product Manager, Dublin</p>
        <h1 className="mt-2 text-[clamp(2rem,3.3vw,3.3rem)] leading-[0.94]">
          I ship AI that <span className="mark-text mark-strong is-marked">people can trust</span>
        </h1>

        <ul className="mt-4 grid grid-cols-3 gap-px border border-ink bg-ink">
          {facts.map(([lead, mark]) => (
            <li key={mark} className="bg-panel px-2.5 py-2">
              <p className="text-[10.5px] leading-tight text-paper/55">{lead}</p>
              <p className="mt-1 text-[12.5px] font-bold leading-tight text-mark">{mark}</p>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <a href={personal.resumeUrl} className="btn btn-solid !px-4 !py-2.5 text-small">
            Download CV
          </a>
          <button onClick={copy} className="btn btn-line !px-4 !py-2.5 text-small" aria-live="polite">
            {copied ? "Email copied" : "Copy email"}
          </button>
          <span className="ml-auto flex gap-3 text-small font-semibold">
            <Link href="/about" className="underline-grow">
              About
            </Link>
            <Link href="/writing" className="underline-grow">
              Writing
            </Link>
          </span>
        </div>
      </section>

      {/* the graph, top and centre */}
      <section className="console on-panel border border-ink p-4 lg:col-span-8 xl:px-5">
        <GraphWriter compact />
      </section>

      {/* work history */}
      <BloomTile href="/work" label="Work history" className="flex flex-col bg-paper p-4 lg:col-span-4">
        <TileHead title="Work history" meta={`${roles.length} roles, 2021 to now`} />
        <svg viewBox="0 0 300 96" preserveAspectRatio="none" className="mt-3 w-full flex-1" aria-hidden>
          {[2021, 2022, 2023, 2024, 2025, 2026].map((y) => (
            <line key={y} x1={((y - 2021) / 6.05) * 300} y1="0" x2={((y - 2021) / 6.05) * 300} y2="96" stroke="#E4E3DD" />
          ))}
          {roles.map((e, i) => {
            const x = ((e.span![0] - 2021) / 6.05) * 300;
            const w = Math.max(((e.span![1] - e.span![0]) / 6.05) * 300, 5);
            return (
              <rect
                key={e.company}
                x={x}
                y={4 + i * 11.4}
                width={w}
                height="8"
                fill={laneColour[e.lane ?? "enterprise"]}
                stroke="#0A0A0A"
                strokeWidth="0.8"
              />
            );
          })}
        </svg>
        <p className="mt-2 truncate text-small text-slate">
          Now: <span className="font-semibold text-ink">{experience[0].role}, {experience[0].company}</span>
        </p>
      </BloomTile>

      {/* projects */}
      <BloomTile href="/projects" label="Projects" className="flex flex-col bg-panel p-4 text-paper lg:col-span-4 lg:row-span-2">
        <TileHead title="Projects" meta={`${projects.length} builds`} dark />
        <ul className="mt-3 grid grid-cols-2 content-start gap-x-3 gap-y-0.5">
          {featured.map((p, i) => (
            <li key={p.name}>
              <Link
                href={`/projects#${projectId(p.name)}`}
                onMouseEnter={() => setHoverProject(p.name)}
                onFocus={() => setHoverProject(p.name)}
                className="group/p flex items-center gap-2 py-1 text-[13px] font-semibold text-paper/80 hover:text-mark"
              >
                <span
                  aria-hidden
                  className="h-2 w-2 shrink-0 border border-paper/50"
                  style={{ background: i < 4 ? "#FFE24A" : "transparent" }}
                />
                <span className="truncate">{p.name}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-auto border-t border-paper/15 pt-3">
          <p className="font-display text-[1.05rem] font-bold text-paper">{hp.name}</p>
          <p className="mt-1 text-small text-paper/75">{hp.summary}</p>
          <ul className="mt-2 flex flex-wrap gap-1">
            {hp.metrics.slice(0, 2).map((m) => (
              <li key={m} className="border border-mark bg-mark px-1.5 py-0.5 text-[11px] font-semibold text-ink">
                {m}
              </li>
            ))}
          </ul>
        </div>
      </BloomTile>

      {/* skills */}
      <BloomTile href="/skills" label="Skills" className="flex flex-col bg-paper p-4 lg:col-span-4">
        <TileHead title="Skills" meta={`${totalSkills} tools`} />
        <ul className="mt-3 flex flex-1 flex-wrap content-start gap-1 overflow-hidden">
          {provedSkills.slice(0, 22).map((s, i) => (
            <li
              key={s}
              className="border border-ink px-1.5 py-0.5 text-[11.5px] font-semibold"
              style={{ background: ["#FFE24A", "#9DB6D3", "#8FD8C6"][i % 3] }}
            >
              {s}
            </li>
          ))}
        </ul>
      </BloomTile>

      {/* track record */}
      <BloomTile href="/record" label="Track record" className="flex flex-col bg-mark p-4 lg:col-span-3">
        <TileHead title="Track record" />
        <p className="mt-2 font-display text-[clamp(2rem,3vw,2.8rem)] font-bold leading-none">Top 0.5%</p>
        <p className="mt-1 text-small leading-snug">of 50,000+ at the Google Cloud Agentic AI Hackathon</p>
        <p className="ident mt-auto pt-2 !text-ink/70">
          {wins} wins, {finals} finals
        </p>
      </BloomTile>

      {/* gallery */}
      <BloomTile href="/gallery" label="Gallery" className="flex flex-col bg-sheet p-4 lg:col-span-3">
        <TileHead title="Gallery" meta={`${gallery.length} photos`} />
        <div className="relative mt-3 min-h-[110px] flex-1">
          {gallery.slice(0, 3).map((g, i) => (
            <span
              key={g.id}
              className="absolute top-0 h-full w-[46%] overflow-hidden border border-ink bg-paper shadow-[0_10px_20px_-12px_rgba(0,0,0,0.6)] transition-transform duration-500 group-hover:rotate-0"
              style={{ left: `${i * 26}%`, transform: `rotate(${(i - 1) * 5}deg)`, zIndex: 3 - i }}
            >
              <Image src={g.src} alt="" fill sizes="160px" className="object-cover" />
            </span>
          ))}
        </div>
      </BloomTile>

      {/* risk console */}
      <BloomTile href="/console" label="Risk console" className="console on-panel flex flex-col p-4 text-paper lg:col-span-2">
        <TileHead title="Risk console" dark />
        <ul className="mt-3 flex-1 space-y-2">
          {tierBars.map(([name, colour, w]) => (
            <li key={name} className="flex items-center gap-2">
              <span className="block h-2 shrink-0" style={{ width: `${w * 0.55}%`, background: colour }} />
              <span className="truncate text-[10.5px] text-paper/55">{name}</span>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-[11.5px] leading-snug text-paper/60">Classify a system under the EU AI Act</p>
      </BloomTile>
    </main>
  );
}
