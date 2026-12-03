"use client";

import { motion } from "motion/react";
import SectionHead from "@/components/SectionHead";
import { awards } from "@/data/awards";
import { certifications } from "@/data/certifications";

const isWin = (o: string) => /winner|top 0\.5/i.test(o);
const isFinal = (o: string) => /finalist/i.test(o);

/** How big the field was. Drives the bar, so scale is visible rather than claimed. */
function fieldOf(a: { scale: string; title: string }) {
  const s = `${a.scale} ${a.title}`.toLowerCase();
  if (/50,000|global|international/.test(s)) return { label: "Global", w: 100 };
  if (/national/.test(s)) return { label: "National", w: 72 };
  if (/regional/.test(s)) return { label: "Regional", w: 48 };
  if (/university|chapter|postgraduate|trinity/.test(s)) return { label: "University", w: 32 };
  return null;
}

const ease = [0.16, 1, 0.3, 1] as const;

function Percentile() {
  const dots = Array.from({ length: 200 }, (_, i) => i);
  return (
    <svg viewBox="0 0 200 72" className="w-full max-w-[22rem]" role="img" aria-label="One filled square in two hundred: the top 0.5 percent of fifty thousand teams.">
      {dots.map((d) => {
        const col = d % 25;
        const row = Math.floor(d / 25);
        const lit = d === 0;
        return (
          <motion.rect
            key={d}
            x={col * 8}
            y={row * 9}
            width="5.5"
            height="5.5"
            fill={lit ? "#FFE24A" : "#E4E3DD"}
            stroke={lit ? "#0A0A0A" : "none"}
            strokeWidth="1"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.25, delay: lit ? 1.1 : Math.min(d * 0.004, 0.9), ease }}
          />
        );
      })}
    </svg>
  );
}

export default function Ledger() {
  const rank = (o: string) => (isWin(o) ? 0 : isFinal(o) ? 1 : 2);
  const ranked = [...awards].sort((a, b) => rank(a.outcome) - rank(b.outcome));
  const wins = awards.filter((a) => isWin(a.outcome)).length;
  const finals = awards.filter((a) => isFinal(a.outcome)).length;

  return (
    <section id="record" className="border-t border-stone bg-sheet px-5 py-16 md:px-8 lg:py-20">
      <div className="mx-auto max-w-page">
        <SectionHead title="The record" />

        <div className="mt-10 grid gap-10 border-y border-ink py-10 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:gap-16">
          <div>
            <Percentile />
            <p className="mt-4 max-w-[34ch] text-small text-slate">
              One square in two hundred. That is where IGNITRIX landed against 50,000 teams at the Google
              Cloud Agentic AI Hackathon.
            </p>
          </div>
          <dl className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:pt-2">
            {[
              [String(wins), "outright wins"],
              [String(finals), "times a finalist"],
              ["50,000+", "in the largest field entered"],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="font-display text-[clamp(2.4rem,4.4vw,3.4rem)] font-bold leading-none">{n}</dt>
                <dd className="mt-2 text-small leading-snug text-slate">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        <ul className="mt-12">
          {ranked.map((a, i) => {
            const f = fieldOf(a);
            const win = isWin(a.outcome);
            return (
              <li
                key={a.title}
                className="row group grid grid-cols-[3.4rem_minmax(0,1fr)] items-baseline gap-x-6 gap-y-2 py-5 md:grid-cols-[3.4rem_minmax(0,1fr)_9rem_minmax(0,13rem)]"
              >
                <span className="ident">{a.year}</span>
                <span>
                  <span className="font-display text-[1.15rem] font-bold leading-snug tracking-tight transition-colors group-hover:text-slate md:text-[1.3rem]">
                    {a.title}
                  </span>
                  {a.scale ? <span className="mt-0.5 block text-small text-slate">{a.scale}</span> : null}
                </span>

                <span className="col-span-2 md:col-span-1">
                  {f ? (
                    <>
                      <svg viewBox="0 0 100 10" className="w-[8rem]" aria-hidden>
                        <rect x="0" y="3" width="100" height="4" fill="#E4E3DD" />
                        <motion.rect
                          x="0"
                          y="0"
                          height="10"
                          fill={win ? "#FFE24A" : "#0A0A0A"}
                          initial={{ width: 0 }}
                          whileInView={{ width: f.w }}
                          viewport={{ once: true, margin: "-40px" }}
                          transition={{ duration: 0.6, delay: Math.min(i * 0.04, 0.4), ease }}
                        />
                      </svg>
                      <span className="ident mt-1 block">{f.label} field</span>
                    </>
                  ) : null}
                </span>

                <span className="col-span-2 md:col-span-1 md:text-right">
                  <span
                    className={`inline-block text-small font-semibold ${
                      win ? "mark-text is-marked" : "text-slate"
                    }`}
                  >
                    {a.outcome}
                  </span>
                </span>
              </li>
            );
          })}
        </ul>

        <div className="mt-12">
          <h3 id="certifications" className="text-xl">
            Certifications
          </h3>
          <ul className="mt-4 grid gap-x-12 border-t border-ink sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((c) => (
              <li key={c.id} className="row flex items-baseline justify-between gap-4 py-3">
                {c.url ?? c.image ? (
                  <a href={c.url ?? c.image} target="_blank" rel="noopener noreferrer" className="text-base font-medium underline-grow">
                    {c.title}
                  </a>
                ) : (
                  <span className="text-base font-medium">{c.title}</span>
                )}
                <span className="ident shrink-0">{c.issued}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
