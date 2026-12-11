"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import GraphWriter from "@/components/GraphWriter";

/** The graph lies flat like a keyboard, then tips up to face you as you scroll. */
export default function GraphChapter() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.registerPlugin(ScrollTrigger);
        gsap.fromTo(
          ".board",
          { rotateX: 58, y: 120, scale: 0.86, opacity: 0.3 },
          {
            rotateX: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top 85%", end: "top 15%", scrub: 0.7 },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} className="console on-panel px-6 py-28 md:px-10 lg:py-36">
      <div className="mx-auto max-w-page">
        <div className="mx-auto max-w-2xl text-center">
          <p className="fell text-[1.1rem] text-mark/80">A small toy</p>
          <h2 className="mt-4 text-[clamp(2.6rem,5.2vw,4.6rem)] leading-[0.95] text-paper">Leave a mark</h2>
          <p className="mt-5 text-[1.2rem] leading-relaxed text-paper/65">
            Type a word and it fills in like a year of commits on GitHub.
          </p>
        </div>
        <div className="mt-14" style={{ perspective: "1400px" }}>
          <div className="board" style={{ transformOrigin: "50% 100%" }}>
            <GraphWriter />
          </div>
        </div>
      </div>
    </section>
  );
}
