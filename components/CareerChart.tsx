"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { experience } from "@/data/experience";
import { laneColour, laneLabel, study } from "@/data/chart";

const X0 = 2021;
const X1 = 2027.05;
const W = 1000;
const PLOT = 862;
const ROW = 26;
const GAP = 6;
const TOP = 26;
const LEFT = 0;

const x = (year: number) => ((year - X0) / (X1 - X0)) * PLOT;

export default function CareerChart({
  activeId,
  onPick,
}: {
  activeId: string | null;
  onPick: (id: string) => void;
}) {
  const root = useRef<SVGSVGElement>(null);
  const rows = experience.filter((e) => e.span);
  const height = TOP + rows.length * (ROW + GAP) + 54;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.registerPlugin(ScrollTrigger);
        gsap.from(root.current!.querySelectorAll(".bar"), {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 0.85,
          ease: "expo.out",
          stagger: 0.06,
          scrollTrigger: { trigger: root.current, start: "top 82%", once: true },
        });
        gsap.from(root.current!.querySelectorAll(".study-bar"), {
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          scrollTrigger: { trigger: root.current, start: "top 82%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <figure className="mt-10">
      <svg
        ref={root}
        viewBox={`0 0 ${W} ${height}`}
        className="w-full"
        role="img"
        aria-label="Career chart: roles from 2021 to 2027, grouped by product, enterprise delivery, consulting and research, with degrees drawn behind them."
      >
        {/* year grid */}
        {Array.from({ length: 7 }, (_, i) => X0 + i).map((yr) => (
          <g key={yr}>
            <line x1={x(yr)} y1={TOP - 10} x2={x(yr)} y2={height - 44} stroke="#D5C29C" strokeWidth="1" />
            <text x={x(yr)} y={TOP - 16} fontSize="11" fill="#6A5643" fontFamily="IBM Plex Mono, monospace">
              {yr}
            </text>
          </g>
        ))}

        {/* study, behind the work */}
        {study.map((sd, i) => (
          <g key={sd.label} className="study-bar">
            <rect
              x={x(sd.span[0])}
              y={TOP - 6}
              width={x(sd.span[1]) - x(sd.span[0])}
              height={rows.length * (ROW + GAP) - GAP + 12}
              fill="#26190F"
              opacity="0.035"
            />
            <text
              x={x(sd.span[0]) + 8}
              y={height - 48 - (i === 0 ? 0 : 16)}
              fontSize="11"
              fill="#6A5643"
              fontFamily="IBM Plex Mono, monospace"
            >
              {sd.label}
            </text>
          </g>
        ))}

        {/* one bar per role */}
        {rows.map((e, i) => {
          const id = `${e.role}-${e.company}`;
          const on = activeId === id;
          const bx = x(e.span![0]);
          const bw = Math.max(x(e.span![1]) - bx, 10);
          const by = TOP + i * (ROW + GAP);
          const fill = laneColour[e.lane ?? "enterprise"];
          return (
            <g
              key={id}
              className="cursor-pointer"
              onClick={() => onPick(id)}
              role="button"
              tabIndex={0}
              onKeyDown={(ev) => (ev.key === "Enter" || ev.key === " ") && onPick(id)}
              aria-label={`${e.role} at ${e.company}, ${e.period}`}
            >
              <rect
                className="bar"
                x={bx}
                y={by}
                width={bw}
                height={ROW}
                fill={fill}
                stroke="#26190F"
                strokeWidth={on ? 2.5 : 1}
                
              />
              {bw > 170 ? (
                <text
                  x={bx + 10}
                  y={by + ROW / 2 + 4}
                  fontSize="12.5"
                  fontWeight="600"
                  fill={e.lane === "enterprise" ? "#F3EAD6" : "#26190F"}
                  className="pointer-events-none"
                >
                  {e.company}
                </text>
              ) : (
                <text
                  x={bx + bw + 8}
                  y={by + ROW / 2 + 4}
                  fontSize="12.5"
                  fontWeight="600"
                  fill="#26190F"
                  className="pointer-events-none"
                >
                  {e.company}
                </text>
              )}
            </g>
          );
        })}

        <line x1={LEFT} y1={height - 40} x2={PLOT} y2={height - 40} stroke="#26190F" strokeWidth="1" />
      </svg>

      <figcaption className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
        {Object.keys(laneLabel).map((k) => (
          <span key={k} className="flex items-center gap-2 text-small text-slate">
            <span
              aria-hidden
              className="h-3 w-3 border border-ink"
              style={{ background: laneColour[k] }}
            />
            {laneLabel[k]}
          </span>
        ))}
        <span className="text-small text-slate">Shaded blocks are degrees. Click a bar to open the role.</span>
      </figcaption>
    </figure>
  );
}
