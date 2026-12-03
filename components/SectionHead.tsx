"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

export default function SectionHead({
  title,
  standfirst,
  aside,
  dark = false,
}: {
  title: string;
  standfirst?: string;
  aside?: React.ReactNode;
  dark?: boolean;
}) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.registerPlugin(ScrollTrigger, SplitText);
        const h = root.current!.querySelector("h2");
        if (!h) return;
        const split = new SplitText(h, { type: "lines", linesClass: "sh-line" });
        gsap.set(h, { perspective: 600 });
        gsap.from(split.lines, {
          yPercent: 104,
          opacity: 0,
          duration: 0.85,
          ease: "expo.out",
          stagger: 0.09,
          scrollTrigger: { trigger: root.current, start: "top 86%", once: true },
        });
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <header
      ref={root}
      className={`grid gap-6 border-t pt-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:gap-16 ${
        dark ? "border-paper/30" : "border-ink"
      }`}
    >
      <h2 className="sh-clip max-w-3xl text-[clamp(2.1rem,5vw,4rem)]">{title}</h2>
      <div className="lg:pt-2">
        {standfirst ? <p className={`max-w-read text-base ${dark ? "text-paper/65" : "text-slate"}`}>{standfirst}</p> : null}
        {aside}
      </div>
    </header>
  );
}
