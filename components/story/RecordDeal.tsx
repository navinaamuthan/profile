"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import ChapterText from "@/components/story/Chapter";
import OpenLink from "@/components/story/OpenLink";
import { awards } from "@/data/awards";

const picks = [
  { title: "Google Cloud Agentic AI Hackathon", big: "Top 0.5%", line: "of 50,000+ teams, with IGNITRIX", tone: "mark" },
  { title: "Bloomberg BPuzzled", big: "Winner", line: "Trinity College Dublin", tone: "ink" },
  { title: "Trinity Career Skills Award", big: "Awarded", line: "Trinity College Dublin, 2026", tone: "paper" },
] as const;

/** Three cards start as one stack, then deal out across the table as you scroll. */
export default function RecordDeal() {
  const root = useRef<HTMLElement>(null);
  const finals = awards.filter((a) => /finalist/i.test(a.outcome)).length;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.registerPlugin(ScrollTrigger);
        const cards = gsap.utils.toArray<HTMLElement>(".deal-card");
        const to = [
          { x: -250, y: 30, rotate: -8 },
          { x: 0, y: -20, rotate: 0 },
          { x: 250, y: 30, rotate: 8 },
        ];
        gsap.set(cards, { x: 0, y: 80, rotate: (n: number) => (n - 1) * 3, scale: 0.92 });
        gsap.to(cards, {
          x: (n: number) => to[n].x,
          y: (n: number) => to[n].y,
          rotate: (n: number) => to[n].rotate,
          scale: 1,
          ease: "power2.out",
          stagger: 0.06,
          scrollTrigger: { trigger: root.current, start: "top 70%", end: "center 55%", scrub: 0.8 },
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} className="overflow-hidden px-6 py-28 md:px-10 lg:py-40">
      <div className="mx-auto grid max-w-page items-center gap-16 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
        <ChapterText
          kicker="04 Track record"
          title="Rooms I was trusted in"
          line={`Three wins, ${finals} times a finalist, and the roles people elected or picked me for.`}
        >
          <OpenLink href="/record">Open the track record</OpenLink>
        </ChapterText>

        <div className="relative flex min-h-[26rem] flex-col items-center justify-center gap-4 lg:block">
          {picks.map((c) => (
            <article
              key={c.title}
              className={`deal-card w-full max-w-[17rem] p-6 shadow-[0_30px_50px_-30px_rgba(0,0,0,0.6)] lg:absolute lg:left-1/2 lg:top-1/2 lg:-ml-[8.5rem] lg:-mt-[10rem] lg:h-[20rem] ${
                c.tone === "mark" ? "bg-mark" : c.tone === "ink" ? "bg-ink text-paper" : "border border-ink bg-sheet"
              }`}
            >
              <p className={`text-small font-semibold ${c.tone === "ink" ? "text-paper/70" : "text-ink/70"}`}>{c.title}</p>
              <p className="mt-10 font-display text-[2.8rem] font-bold leading-none tracking-tight lg:mt-24">{c.big}</p>
              <p className={`mt-3 text-small ${c.tone === "ink" ? "text-paper/70" : "text-ink/70"}`}>{c.line}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
