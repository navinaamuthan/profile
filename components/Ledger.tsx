"use client";

import { motion } from "motion/react";
import SectionHead from "@/components/SectionHead";
import Tilt from "@/components/Tilt";
import { awards } from "@/data/awards";
import { certifications } from "@/data/certifications";

const isWin = (o: string) => /winner|top 0\.5/i.test(o);
const isFinal = (o: string) => /finalist/i.test(o);
const ease = [0.16, 1, 0.3, 1] as const;

/** Wins take a full tile, finals a bordered one, roles a quiet one.
 *  Nothing is stretched to fill a grid: the layout reflects the rank. */
export default function Ledger() {
  const rank = (a: { outcome: string }) => (isWin(a.outcome) ? 0 : isFinal(a.outcome) ? 1 : 2);
  const ranked = [...awards].sort((a, b) => rank(a) - rank(b));

  return (
    <section id="record" className="border-t border-stone bg-sheet px-5 py-14 md:px-8 lg:py-18">
      <div className="mx-auto max-w-page">
        <SectionHead title="Mentions" standfirst="Wins first, then finals, then the rooms I was asked into." />

        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ranked.map((a, i) => {
            const win = isWin(a.outcome);
            const headline = i === 0;
            const fin = isFinal(a.outcome);
            return (
              <motion.li
                key={a.title}
                className={win && headline ? "lg:col-span-2" : undefined}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: Math.min(i * 0.05, 0.45), ease }}
              >
                <Tilt max={6} lift={8}>
                  <div
                    className={`tilt-sheen group flex h-full flex-col justify-between p-4 ${
                      win
                        ? "bg-mark shadow-[0_18px_40px_-28px_rgba(0,0,0,0.8)]"
                        : fin
                          ? "border border-ink bg-paper"
                          : "border border-stone bg-paper"
                    }`}
                  >
                <div className="flex items-start justify-between gap-3">
                  <p
                    className={`font-display font-bold leading-tight tracking-tight ${
                      headline ? "text-[1.6rem]" : win ? "text-[1.25rem]" : "text-[1.1rem]"
                    }`}
                  >
                    {a.title}
                  </p>
                  <span className="ident shrink-0">{a.year}</span>
                </div>
                <div className="mt-6">
                  <p className={`font-semibold ${win ? "text-base" : "text-small"}`}>{a.outcome}</p>
                  {a.scale ? <p className="mt-0.5 text-small text-slate">{a.scale}</p> : null}
                </div>
                    <span
                      aria-hidden
                      className={`mt-3 block h-[3px] origin-left transition-transform duration-300 group-hover:scale-x-100 ${
                        win ? "scale-x-100 bg-ink" : fin ? "scale-x-0 bg-ink" : "scale-x-0 bg-stone"
                      }`}
                    />
                  </div>
                </Tilt>
              </motion.li>
            );
          })}
        </ul>

        <div className="mt-10 grid gap-x-10 gap-y-2 border-t border-ink pt-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((c) => (
            <p key={c.id} className="flex items-baseline justify-between gap-4 text-small">
              {c.url ?? c.image ? (
                <a href={c.url ?? c.image} target="_blank" rel="noopener noreferrer" className="font-medium underline-grow">
                  {c.title}
                </a>
              ) : (
                <span className="font-medium">{c.title}</span>
              )}
              <span className="ident shrink-0">{c.issued}</span>
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
