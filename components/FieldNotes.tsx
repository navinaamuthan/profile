"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { articles } from "@/data/writing";

/**
 * Set as a publication rather than a portfolio tab: one measure, generous
 * leading, and the note opening in place. If an article gains a `body`
 * in data/writing.ts, it renders here as a reader view instead of a link.
 */
export default function FieldNotes() {
  const published = articles.filter((a) => a.status === "published");
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section id="notes" className="px-5 py-14 md:px-8 lg:py-18">
      <div className="mx-auto max-w-page">
        <div className="rule-top flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3 pt-5">
          <h2 className="text-[clamp(2.1rem,5vw,4rem)]">Field notes</h2>
          <p className="max-w-read text-base text-slate">
            Longer arguments about governing AI, with the reasoning left in so you can check it.
          </p>
        </div>

        <ol className="mx-auto mt-14 max-w-3xl border-t border-ink">
          {published.map((a) => {
            const isOpen = open === a.title;
            return (
              <li key={a.title} className="row py-8">
                <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
                  <ul className="flex flex-wrap gap-1.5">
                    {a.tags.map((t) => (
                      <li key={t} className="tile tile-quiet">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <p className="ident">
                    {a.date}, {a.readingTime}
                  </p>
                </div>

                <h3 className="mt-3 max-w-[26ch] text-[clamp(1.6rem,3.1vw,2.3rem)] leading-[1.06]">
                  <button onClick={() => setOpen(isOpen ? null : a.title)} className="text-left" aria-expanded={isOpen}>
                    <span className="mark-text" style={isOpen ? { backgroundSize: "100% 0.42em" } : undefined}>
                      {a.title}
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-x-10 pt-5 md:grid-cols-[minmax(0,1fr)_9rem]">
                        <p className="max-w-[62ch] text-lead leading-relaxed text-slate">{a.summary}</p>
                        <p className="ident mt-4 md:mt-1">
                          {a.featured ? "Most read" : "Essay"}
                        </p>
                      </div>
                      {a.link && (
                        <p className="mt-6">
                          <a
                            href={a.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-line"
                          >
                            {a.linkLabel?.replace(/\s*[→↗]\s*$/, "") || "Read the full piece"}
                          </a>
                        </p>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
