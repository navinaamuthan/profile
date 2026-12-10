"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import ChapterText from "@/components/story/Chapter";
import OpenLink from "@/components/story/OpenLink";
import { gallery } from "@/data/gallery";

const shots = gallery.slice(0, 5);
const spread = [
  { x: -400, y: 40, r: -10 },
  { x: -200, y: -30, r: -4 },
  { x: 0, y: 10, r: 1 },
  { x: 200, y: -26, r: 5 },
  { x: 400, y: 36, r: 11 },
];

/** A stack of prints fans out across the table as it scrolls into view. */
export default function GalleryFan() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.registerPlugin(ScrollTrigger);
        const prints = gsap.utils.toArray<HTMLElement>(".print");
        gsap.set(prints, { x: 0, y: 60, rotate: (n: number) => (n - 2) * 2 });
        gsap.to(prints, {
          x: (n: number) => spread[n].x,
          y: (n: number) => spread[n].y,
          rotate: (n: number) => spread[n].r,
          ease: "power2.out",
          scrollTrigger: { trigger: root.current, start: "top 65%", end: "center 50%", scrub: 0.8 },
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} className="overflow-hidden border-t border-stone bg-sheet px-6 py-28 md:px-10 lg:py-36">
      <div className="mx-auto max-w-page">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <ChapterText kicker="05 Gallery" title="Off the screen" line="Hackathon floors, award nights and consulting teams." />
          <OpenLink href="/gallery">Open the gallery</OpenLink>
        </div>

        <div className="relative mt-16 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:block lg:h-[26rem]">
          {shots.map((g) => (
            <a
              key={g.id}
              href={`/gallery#shot-${g.id}`}
              className="print block bg-white p-2.5 pb-9 shadow-[0_24px_44px_-26px_rgba(0,0,0,0.7)] transition-[box-shadow] hover:shadow-[0_34px_60px_-26px_rgba(0,0,0,0.8)] lg:absolute lg:left-1/2 lg:top-0 lg:-ml-[9.5rem] lg:w-[19rem]"
            >
              <span className="relative block aspect-[4/3] overflow-hidden bg-stone">
                <Image src={g.src} alt={g.caption} fill sizes="(min-width: 1024px) 304px, 45vw" className="object-cover" />
              </span>
              <span className="mt-2 block truncate text-[12.5px] font-semibold">{g.caption}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
