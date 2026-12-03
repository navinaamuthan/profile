"use client";

import { useState } from "react";
import { motion } from "motion/react";
import SectionHead from "@/components/SectionHead";
import SkillIcon from "@/components/SkillIcon";
import { skillCategories } from "@/data/skills";
import { skillToCerts } from "@/data/certifications";
import { projects } from "@/data/projects";
import { experience } from "@/data/experience";
import { projectId } from "@/lib/slug";

/**
 * An index, not a wall of pills. Anything with a receipt is set in ink and
 * links to the proof; the bar beside each row shows how much of that row
 * has actually been shipped.
 */
export default function Toolkit() {
  const [hint, setHint] = useState<string | null>(null);

  const jump = (names: string[]) => {
    const target = projects.find((p) => p.name === names[0]);
    if (target) {
      document.getElementById(projectId(target.name))?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  /** Where a skill was actually used: a project, a certification, or a role. */
  const norm = (v: string) => v.toLowerCase().replace(/[^a-z]/g, "");
  const roleUse = (name: string) => {
    const n = norm(name);
    if (n.length < 4) return null;
    const hit = experience.find((e) =>
      e.tools.some((t) => {
        const tn = norm(t);
        return tn === n || (tn.length > 4 && n.length > 4 && (tn.includes(n) || n.includes(tn)));
      })
    );
    return hit ? hit.company : null;
  };
  const where = (s: { name: string; projects?: string[] }) => {
    if (s.projects?.length) return s.projects.join(", ");
    if (skillToCerts[s.name]?.length) return "certified";
    const r = roleUse(s.name);
    return r ? `used at ${r}` : null;
  };
  const proved = (s: { name: string; projects?: string[] }) => Boolean(where(s));

  return (
    <section id="toolkit" className="px-5 py-16 md:px-8 lg:py-20">
      <div className="mx-auto max-w-page">
        <SectionHead
          title="The toolkit, and the receipts"
          standfirst="Black means it is on my record, in a project or a role. Click to see where."
        />

        <dl className="mt-12">
          {skillCategories.map((c, ci) => {
            const hits = c.skills.filter(proved).length;
            return (
              <div key={c.id} className="row grid gap-x-8 gap-y-4 py-7 md:grid-cols-[11rem_minmax(0,1fr)]">
                <dt>
                  <div className="flex items-center gap-3">
                    <SkillIcon id={c.id} className="text-ink" />
                    <span className="font-display text-xl font-bold tracking-tight">{c.label}</span>
                  </div>
                  <svg viewBox="0 0 120 8" className="mt-3 w-[7.5rem]" aria-hidden>
                    <rect x="0" y="2" width="120" height="4" fill="#E4E3DD" />
                    <motion.rect
                      x="0"
                      y="0"
                      height="8"
                      fill="#FFE24A"
                      stroke="#0A0A0A"
                      strokeWidth="1"
                      initial={{ width: 0 }}
                      whileInView={{ width: (hits / c.skills.length) * 120 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.7, delay: ci * 0.06, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </svg>
                  <p className="ident mt-1.5">
                    {hits} of {c.skills.length} with receipts
                  </p>
                </dt>

                <dd className="flex flex-wrap items-baseline gap-x-1 gap-y-2">
                  {c.skills.map((s, i) => {
                    const sep = i < c.skills.length - 1 ? <span className="px-2 text-stone">/</span> : null;
                    if (!proved(s)) {
                      return (
                        <span key={s.name} className="text-base text-slate">
                          {s.name}
                          {sep}
                        </span>
                      );
                    }
                    const proof = where(s) ?? "";
                    return (
                      <span key={s.name} className="text-base">
                        <button
                          onClick={() => (s.projects?.length ? jump(s.projects) : undefined)}
                          onMouseEnter={() => setHint(`${s.name}: ${proof}`)}
                          onMouseLeave={() => setHint(null)}
                          onFocus={() => setHint(`${s.name}: ${proof}`)}
                          onBlur={() => setHint(null)}
                          className="font-medium text-ink underline-grow"
                          title={proof}
                        >
                          {s.name}
                        </button>
                        {sep}
                      </span>
                    );
                  })}
                </dd>
              </div>
            );
          })}
        </dl>

        <p className="mt-5 h-5 text-small text-slate" role="status">
          {hint}
        </p>
      </div>
    </section>
  );
}
