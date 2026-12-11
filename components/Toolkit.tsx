"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import SectionHead from "@/components/SectionHead";
import SkillIcon from "@/components/SkillIcon";
import { skillCategories } from "@/data/skills";
import { skillToCerts } from "@/data/certifications";
import { projects } from "@/data/projects";
import { experience } from "@/data/experience";
import { projectId } from "@/lib/slug";
import { useRouter } from "next/navigation";

const tint: Record<string, string> = {
  product: "#E2A43A",
  languages: "#8EA3B5",
  data: "#8FB59E",
  ai: "#E2A43A",
  engineering: "#8EA3B5",
  governance: "#8FB59E",
};

const norm = (v: string) => v.toLowerCase().replace(/[^a-z]/g, "");

export default function Toolkit() {
  const [readout, setReadout] = useState<{ name: string; where: string } | null>(null);
  const [only, setOnly] = useState(true);
  const router = useRouter();

  const roleUse = useMemo(() => {
    const pairs: [string, string][] = [];
    for (const e of experience) for (const t of e.tools) pairs.push([norm(t), e.company]);
    return pairs;
  }, []);

  const where = (s: { name: string; projects?: string[] }) => {
    if (s.projects?.length) return `built ${s.projects.join(", ")}`;
    if (skillToCerts[s.name]?.length) return "certified";
    const n = norm(s.name);
    if (n.length < 4) return null;
    const hit = roleUse.find(([k]) => k === n || (k.length > 4 && (k.includes(n) || n.includes(k))));
    return hit ? `used at ${hit[1]}` : null;
  };

  const jump = (names?: string[]) => {
    if (!names?.length) return;
    const t = projects.find((p) => p.name === names[0]);
    if (t) router.push(`/projects#${projectId(t.name)}`);
  };

  const total = skillCategories.reduce((n, c) => n + c.skills.length, 0);
  const proved = skillCategories.reduce((n, c) => n + c.skills.filter((s) => where(s)).length, 0);

  return (
    <section id="toolkit" className="px-5 py-14 md:px-8 lg:py-18">
      <div className="mx-auto max-w-page">
        <SectionHead
          title="Skills"
          standfirst="These all carry a receipt. Hover one to see where it came from."
          aside={
            <div className="mt-5">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-[2.6rem] font-bold leading-none">{proved}</span>
                <span className="text-base text-slate">of {total} carry a receipt</span>
              </div>
              <button
                onClick={() => setOnly((v) => !v)}
                className="btn btn-line mt-4 !py-2 !px-4 text-small"
                aria-pressed={only}
              >
                {only ? "Show everything I touch" : "Show only the proved"}
              </button>
            </div>
          }
        />

        <div className="mt-12 space-y-px bg-stone">
          {skillCategories.map((c, ci) => {
            const items = c.skills.filter((s) => (only ? where(s) : true));
            const hits = c.skills.filter((s) => where(s)).length;
            return (
              <div key={c.id} className="grid gap-x-8 gap-y-4 bg-paper py-6 md:grid-cols-[12rem_minmax(0,1fr)]">
                <div>
                  <div className="flex items-center gap-3">
                    <span
                      className="flex h-9 w-9 items-center justify-center border border-ink"
                      style={{ background: tint[c.id] }}
                    >
                      <SkillIcon id={c.id} className="h-5 w-5 text-ink" />
                    </span>
                    <span className="font-display text-xl font-bold tracking-tight">{c.label}</span>
                  </div>
                  <p className="ident mt-2.5">
                    {hits}/{c.skills.length}
                  </p>
                </div>

                <ul className="flex flex-wrap gap-1.5">
                  {items.map((s, i) => {
                    const w = where(s);
                    return (
                      <motion.li
                        key={s.name}
                        initial={{ opacity: 0, y: 6 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 0.28, delay: Math.min(i * 0.012 + ci * 0.04, 0.5) }}
                      >
                        <button
                          onClick={() => jump(s.projects)}
                          onMouseEnter={() => setReadout(w ? { name: s.name, where: w } : null)}
                          onFocus={() => setReadout(w ? { name: s.name, where: w } : null)}
                          onMouseLeave={() => setReadout(null)}
                          onBlur={() => setReadout(null)}
                          disabled={!w}
                          className={`border px-2.5 py-1.5 text-[13px] leading-none transition-transform duration-200 ${
                            w
                              ? "border-ink font-semibold text-ink hover:-translate-y-0.5"
                              : "border-stone text-slate"
                          }`}
                          style={w ? { background: tint[c.id] } : undefined}
                        >
                          {s.name}
                        </button>
                      </motion.li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>

        <p className="mt-6 flex h-6 items-center gap-3 text-small" role="status">
          {readout ? (
            <>
              <span className="font-semibold">{readout.name}</span>
              <span className="text-slate">{readout.where}</span>
            </>
          ) : (
            <span className="text-slate">Hover a tile.</span>
          )}
        </p>
      </div>
    </section>
  );
}
