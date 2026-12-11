"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import SectionHead from "@/components/SectionHead";
import { gallery, type Shot } from "@/data/gallery";
import { projectId } from "@/lib/slug";
import { useRouter } from "next/navigation";

const tags = ["All", "Hackathons", "Awards", "Consulting", "Events"] as const;
const tint: Record<Shot["tag"], string> = {
  Hackathons: "#E2A43A",
  Awards: "#8FB59E",
  Consulting: "#8EA3B5",
  Events: "#EADDC0",
};
const ease = [0.16, 1, 0.3, 1] as const;

export const awardSlug = (t: string) => "award-" + t.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default function Gallery() {
  const [tag, setTag] = useState<(typeof tags)[number]>("All");
  const [open, setOpen] = useState<number | null>(null);
  const router = useRouter();
  const shown = useMemo(() => (tag === "All" ? gallery : gallery.filter((g) => g.tag === tag)), [tag]);

  const openById = useCallback((id: string) => {
    setTag("All");
    const i = gallery.findIndex((g) => g.id === id);
    if (i >= 0) setOpen(i);
  }, []);

  // a link like /gallery#shot-agentic-ai-day opens that photo
  useEffect(() => {
    const h = window.location.hash;
    if (h.startsWith("#shot-")) openById(h.slice(6));
  }, [openById]);

  // the track record can ask for a photo
  useEffect(() => {
    const on = (e: Event) => openById((e as CustomEvent<string>).detail);
    window.addEventListener("gallery-open", on);
    return () => window.removeEventListener("gallery-open", on);
  }, [openById]);

  useEffect(() => {
    if (open === null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % gallery.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + gallery.length) % gallery.length));
    };
    window.addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", key);
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (path: string) => {
    setOpen(null);
    router.push(path);
  };

  const cur = open === null ? null : gallery[open];

  return (
    <section id="gallery" className="px-5 py-14 md:px-8 lg:py-18">
      <div className="mx-auto max-w-page">
        <SectionHead
          title="Gallery"
          aside={
            <div role="tablist" aria-label="Filter photos" className="flex flex-wrap gap-1.5">
              {tags.map((t) => {
                const n = t === "All" ? gallery.length : gallery.filter((g) => g.tag === t).length;
                const on = t === tag;
                return (
                  <button
                    key={t}
                    role="tab"
                    aria-selected={on}
                    onClick={() => setTag(t)}
                    className={`tile ${on ? "bg-ink text-paper" : "tile-quiet hover:border-ink hover:text-ink"}`}
                  >
                    {t}
                    <span className={`ml-1.5 ${on ? "text-paper/60" : "text-slate"}`}>{n}</span>
                  </button>
                );
              })}
            </div>
          }
        />

        <motion.ul layout className="mt-10 columns-2 gap-3 lg:columns-4 [&>li]:mb-3">
          <AnimatePresence mode="popLayout">
            {shown.map((g, i) => (
              <motion.li
                layout
                key={g.id}
                id={`shot-${g.id}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, delay: Math.min(i * 0.04, 0.3), ease }}
                className="break-inside-avoid"
              >
                <button
                  onClick={() => setOpen(gallery.indexOf(g))}
                  className="group relative block w-full overflow-hidden border border-ink text-left"
                  aria-label={`Open photo: ${g.caption}`}
                >
                  <Image
                    src={g.src}
                    alt={g.caption}
                    width={g.w}
                    height={g.h}
                    sizes="(min-width: 1024px) 320px, 50vw"
                    className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <span
                    className="absolute left-2.5 top-2.5 border border-ink px-2 py-0.5 text-[11.5px] font-semibold"
                    style={{ background: tint[g.tag] }}
                  >
                    {g.tag}
                  </span>
                  <span className="absolute inset-x-0 bottom-0 translate-y-1 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3.5 pt-10 opacity-90 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="block text-small font-semibold text-paper">{g.caption}</span>
                    <span className="ident mt-0.5 block !text-paper/60">
                      {g.place}, {g.year}
                    </span>
                  </span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      <AnimatePresence>
        {cur && (
          <motion.div
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={cur.caption}
            onClick={() => setOpen(null)}
          >
            <motion.figure
              key={cur.id}
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.98, opacity: 0 }}
              transition={{ type: "spring", stiffness: 380, damping: 34 }}
              className="relative flex max-h-full max-w-5xl flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={cur.src}
                alt={cur.caption}
                width={cur.w}
                height={cur.h}
                sizes="90vw"
                loading="eager"
                className="max-h-[74vh] w-auto border border-paper/30 object-contain"
              />
              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3 text-paper">
                <span>
                  <span className="block text-base font-semibold">{cur.caption}</span>
                  <span className="ident !text-paper/55">
                    {cur.place}, {cur.year}
                  </span>
                </span>
                <span className="flex flex-wrap gap-2">
                  {cur.award && (
                    <button className="tile border-paper/40 text-paper hover:bg-mark hover:text-ink" onClick={() => go(`/record#${awardSlug(cur.award!)}`)}>
                      In the track record
                    </button>
                  )}
                  {cur.project && (
                    <button className="tile border-paper/40 text-paper hover:bg-mark hover:text-ink" onClick={() => go(`/projects#${projectId(cur.project!)}`)}>
                      See {cur.project}
                    </button>
                  )}
                </span>
              </figcaption>
              <div className="pointer-events-none absolute inset-y-0 -left-2 -right-2 flex items-center justify-between sm:-left-14 sm:-right-14">
                <button
                  aria-label="Previous photo"
                  className="pointer-events-auto flex h-10 w-10 items-center justify-center border border-paper/40 text-paper hover:bg-mark hover:text-ink"
                  onClick={() => setOpen((i) => (i === null ? i : (i - 1 + gallery.length) % gallery.length))}
                >
                  ‹
                </button>
                <button
                  aria-label="Next photo"
                  className="pointer-events-auto flex h-10 w-10 items-center justify-center border border-paper/40 text-paper hover:bg-mark hover:text-ink"
                  onClick={() => setOpen((i) => (i === null ? i : (i + 1) % gallery.length))}
                >
                  ›
                </button>
              </div>
              <button
                aria-label="Close"
                onClick={() => setOpen(null)}
                className="absolute -top-3 right-0 translate-y-[-100%] text-small font-semibold text-paper/70 hover:text-paper"
              >
                Close
              </button>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
