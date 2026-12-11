"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { projects } from "@/data/projects";
import { cases } from "@/data/cases";
import { schematics } from "@/components/schematics";
import OpenLink from "@/components/story/OpenLink";
import { projectId } from "@/lib/slug";

const flagship = projects.filter((p) => p.flagship || p.featured).slice(0, 4);
const ease = [0.16, 1, 0.3, 1] as const;

/**
 * A tablet rises out of the page and tilts upright, then scrolling flips its
 * screen through the four flagship builds. Pinned on desktop; on small
 * screens and for reduced motion it is a plain, unpinned list.
 */
export default function ProjectsTablet() {
  const root = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  const p = flagship[i];
  const Schematic = schematics[p.name] as (() => JSX.Element) | undefined;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.registerPlugin(ScrollTrigger);
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${window.innerHeight * 3.2}`,
            pin: true,
            scrub: 0.6,
            onUpdate: (st) => {
              const t = Math.max(0, (st.progress - 0.22) / 0.78);
              setI(Math.min(flagship.length - 1, Math.floor(t * flagship.length)));
            },
          },
        });
        tl.fromTo(
          ".tablet",
          { rotateX: 62, y: 220, scale: 0.78, opacity: 0.2 },
          { rotateX: 0, y: 0, scale: 1, opacity: 1, ease: "power2.out", duration: 0.22 }
        )
          .fromTo(".tablet-shadow", { opacity: 0, scaleX: 0.6 }, { opacity: 1, scaleX: 1, duration: 0.22 }, 0)
          .fromTo(".p-copy", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.12 }, 0.1)
          .to({}, { duration: 0.78 });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} className="on-panel relative overflow-hidden bg-panel text-paper">
      <span aria-hidden className="console-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className="relative mx-auto grid min-h-[100svh] max-w-page items-center gap-14 px-6 py-24 md:px-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]">
        <div className="p-copy max-w-md">
          <p className="fell text-[1.05rem] text-mark/80">From the casebook</p>
          <AnimatePresence mode="wait">
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease }}
            >
              <h2 className="mt-4 text-[clamp(3rem,6vw,5.4rem)] leading-[0.92] text-paper">{p.name}</h2>
              <p className="mt-5 text-[1.2rem] leading-relaxed text-paper/70">{p.summary}</p>
              <p className="mt-5 text-small font-semibold text-paper">{p.metrics.slice(0, 2).join("   /   ")}</p>
            </motion.div>
          </AnimatePresence>

          <ol className="mt-10 flex gap-2" aria-label="Flagship projects">
            {flagship.map((f, n) => (
              <li key={f.name}>
                <a
                  href={`/projects#${projectId(f.name)}`}
                  aria-current={n === i}
                  className="block h-1.5 w-10 transition-colors"
                  style={{ background: n === i ? "#E2A43A" : "rgba(243,234,214,0.2)" }}
                  title={f.name}
                >
                  <span className="sr-only">{f.name}</span>
                </a>
              </li>
            ))}
          </ol>
          <div className="mt-10">
            <OpenLink href="/projects" dark>
              Open the casebook, {cases.length} cases
            </OpenLink>
          </div>
        </div>

        <div className="relative" style={{ perspective: "1600px" }}>
          <div className="tablet relative mx-auto max-w-[44rem] rounded-[30px] border border-white/10 bg-[#2A1B13] p-3.5 shadow-[0_60px_120px_-50px_rgba(0,0,0,1)]" style={{ transformOrigin: "50% 100%" }}>
            <span className="absolute left-1/2 top-[6px] h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-white/20" />
            <div className="overflow-hidden rounded-[18px] bg-sheet">
              <div className="flex items-center justify-between border-b border-stone px-5 py-3">
                <span className="font-display text-[1.05rem] font-bold text-ink">{p.name}</span>
                <span className="ident">{p.tag}</span>
              </div>
              <div className="relative aspect-[540/250] p-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={p.name}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    transition={{ duration: 0.4, ease }}
                    className="h-full text-ink"
                  >
                    {Schematic ? <Schematic /> : null}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
          <div aria-hidden className="tablet-shadow mx-auto mt-6 h-6 w-[70%] rounded-[50%] bg-black blur-2xl" />
        </div>
      </div>
    </section>
  );
}
