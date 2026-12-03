"use client";

import { useState } from "react";
import SectionHead from "@/components/SectionHead";
import { skillCategories } from "@/data/skills";
import { skillToCerts } from "@/data/certifications";
import { projects } from "@/data/projects";
import { projectId } from "@/lib/slug";

/**
 * The toolkit reads as an index, not a wall of pills. Anything with a
 * receipt is marked; clicking it jumps to the proof. Everything else is
 * set quietly, so the eye lands on what has been shipped.
 */
export default function Toolkit() {
  const [hint, setHint] = useState<string | null>(null);

  const jump = (names: string[]) => {
    const target = projects.find((p) => p.name === names[0]);
    if (!target) return;
    document.getElementById(projectId(target.name))?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const marked = skillCategories.reduce(
    (n, c) => n + c.skills.filter((s) => s.projects?.length || skillToCerts[s.name]?.length).length,
    0
  );

  return (
    <section id="toolkit" className="px-5 py-16 md:px-8 lg:py-20">
      <div className="mx-auto max-w-page">
        <SectionHead
          title="The toolkit, and where each piece was proved"
          standfirst={`The ${marked} set in black were used to build something on this page. Click one to jump to the evidence. The rest are working knowledge.`}
        />

        <dl className="mt-12">
          {skillCategories.map((c) => (
            <div key={c.id} className="row grid gap-x-10 gap-y-3 py-6 md:grid-cols-[9rem_minmax(0,1fr)]">
              <dt className="font-display text-xl font-bold tracking-tight">{c.label}</dt>
              <dd className="flex flex-wrap items-baseline gap-x-1 gap-y-2">
                {c.skills.map((s, i) => {
                  const proof = s.projects?.length ? s.projects : null;
                  const cert = skillToCerts[s.name];
                  const sep = i < c.skills.length - 1 ? <span className="px-2 text-stone">/</span> : null;
                  if (!proof && !cert) {
                    return (
                      <span key={s.name} className="text-base text-slate">
                        {s.name}
                        {sep}
                      </span>
                    );
                  }
                  return (
                    <span key={s.name} className="text-base">
                      <button
                        onClick={() => (proof ? jump(proof) : undefined)}
                        onMouseEnter={() =>
                          setHint(proof ? `${s.name}: ${proof.join(", ")}` : `${s.name}: certified`)
                        }
                        onMouseLeave={() => setHint(null)}
                        onFocus={() =>
                          setHint(proof ? `${s.name}: ${proof.join(", ")}` : `${s.name}: certified`)
                        }
                        onBlur={() => setHint(null)}
                        className="font-medium text-ink underline-grow decoration-ink"
                        title={proof ? `Built with it: ${proof.join(", ")}` : "Backed by a certification"}
                      >
                        {s.name}
                      </button>
                      {sep}
                    </span>
                  );
                })}
              </dd>
            </div>
          ))}
        </dl>

        <p className="mt-5 h-5 text-small text-slate" role="status">
          {hint}
        </p>
      </div>
    </section>
  );
}
