"use client";

import Image from "next/image";
import { motion } from "motion/react";
import SectionHead from "@/components/SectionHead";
import Tilt from "@/components/Tilt";
import { awards } from "@/data/awards";
import { certifications } from "@/data/certifications";
import { gallery } from "@/data/gallery";
import { awardSlug } from "@/components/Gallery";

const isWin = (o: string) => /winner|top 0\.5|awarded/i.test(o);
const isFinal = (o: string) => /finalist/i.test(o);
const ease = [0.16, 1, 0.3, 1] as const;

function PhotoStack({ title }: { title: string }) {
  const shots = gallery.filter((g) => g.award === title).slice(0, 3);
  if (!shots.length) return null;
  return (
    <button
      onClick={() => window.dispatchEvent(new CustomEvent("gallery-open", { detail: shots[0].id }))}
      className="group/stack relative mt-4 flex h-14 items-center gap-3 text-left"
      aria-label={`See ${shots.length} photo${shots.length > 1 ? "s" : ""} from ${title}`}
    >
      <span className="relative h-14 w-[4.5rem] shrink-0">
        {shots.map((s, i) => (
          <span
            key={s.id}
            className="absolute top-0 h-14 w-11 overflow-hidden border border-ink bg-paper shadow-[0_6px_14px_-8px_rgba(0,0,0,0.6)] transition-transform duration-300"
            style={{
              left: i * 13,
              transform: `rotate(${(i - 1) * 6}deg)`,
              zIndex: 3 - i,
            }}
          >
            <Image src={s.src} alt="" width={88} height={112} className="h-full w-full object-cover" />
          </span>
        ))}
      </span>
      <span className="text-[12.5px] font-semibold underline-grow">
        {shots.length} photo{shots.length > 1 ? "s" : ""}
      </span>
    </button>
  );
}

/** Ranked, not listed: the headline win takes a double tile, wins are
 *  filled, finals bordered, rooms quiet. Photos hang off the ones that have them. */
export default function Ledger() {
  const rank = (a: { outcome: string; title: string }) =>
    a.title.startsWith("Google Cloud") ? -1 : isWin(a.outcome) ? 0 : isFinal(a.outcome) ? 1 : 2;
  const ranked = [...awards].sort((a, b) => rank(a) - rank(b));

  return (
    <section id="record" className="border-y border-stone bg-sheet px-5 py-14 md:px-8 lg:py-18">
      <div className="mx-auto max-w-page">
        <SectionHead title="Track record" standfirst="Wins first, then finals, then the rooms I was asked into." />

        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ranked.map((a, i) => {
            const win = isWin(a.outcome);
            const fin = isFinal(a.outcome);
            const headline = i === 0;
            return (
              <motion.li
                key={a.title}
                id={awardSlug(a.title)}
                className={`scroll-mt-28 ${headline ? "sm:col-span-2" : ""}`}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: Math.min(i * 0.04, 0.4), ease }}
              >
                <Tilt max={5} lift={8}>
                  <div
                    className={`tilt-sheen group flex h-full flex-col p-4 ${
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
                          headline ? "text-[1.6rem]" : win ? "text-[1.2rem]" : "text-[1.05rem]"
                        }`}
                      >
                        {a.title}
                      </p>
                      <span className="ident shrink-0">{a.year}</span>
                    </div>
                    <div className="mt-auto pt-5">
                      <p className={`font-semibold ${win ? "text-base" : "text-small"}`}>{a.outcome}</p>
                      {a.scale ? <p className="mt-0.5 text-small text-slate">{a.scale}</p> : null}
                      <PhotoStack title={a.title} />
                    </div>
                  </div>
                </Tilt>
              </motion.li>
            );
          })}
        </ul>

        <details className="group mt-8 border-t border-ink pt-4">
          <summary className="flex cursor-pointer list-none items-center justify-between text-small font-semibold">
            Certifications ({certifications.length})
            <span className="text-xl font-light transition-transform duration-300 group-open:rotate-45">+</span>
          </summary>
          <div className="mt-3 grid gap-x-10 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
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
        </details>
      </div>
    </section>
  );
}
