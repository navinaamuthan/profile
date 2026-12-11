"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

const INK = "#26190F";
const MARK = "#E2A43A";
const MIST = "#8EA3B5";
const MINT = "#8FB59E";

function Box({
  x, y, w, h, label, sub, fill = "none", small = false,
}: {
  x: number; y: number; w: number; h: number;
  label: string; sub?: string; fill?: string; small?: boolean;
}) {
  return (
    <g className="node">
      <rect x={x} y={y} width={w} height={h} fill={fill} stroke={INK} strokeWidth="1.4" />
      <text x={x + w / 2} y={y + (sub ? h / 2 - 2 : h / 2 + 4)} textAnchor="middle" fontSize={small ? 10.5 : 12} fontWeight="600" fill={INK}>
        {label}
      </text>
      {sub ? (
        <text x={x + w / 2} y={y + h / 2 + 12} textAnchor="middle" fontSize="9.5" fill="#6A5643">{sub}</text>
      ) : null}
    </g>
  );
}

function Arrow({ d, dashed = false }: { d: string; dashed?: boolean }) {
  return <path className="wire" d={d} fill="none" stroke={INK} strokeWidth="1.3" markerEnd="url(#ar)" strokeDasharray={dashed ? "4 4" : undefined} />;
}

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  const root = useRef<SVGSVGElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.registerPlugin(ScrollTrigger);
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 85%", once: true } });
      tl.from(root.current!.querySelectorAll(".node"), { opacity: 0, y: 10, duration: 0.5, stagger: 0.07, ease: "expo.out" })
        .from(root.current!.querySelectorAll(".wire"), { opacity: 0, duration: 0.4, stagger: 0.05 }, 0.25);
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <svg ref={root} viewBox="0 0 540 230" className="w-full" role="img" aria-label={label}>
      <defs>
        <marker id="ar" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L8 4 L0 8 z" fill={INK} />
        </marker>
      </defs>
      {children}
    </svg>
  );
}

function AIEF() {
  const frameworks = ["TCD REAMS", "EU AI Act", "Horizon Europe", "ACM / NeurIPS"];
  return (
    <Frame label="Four governance frameworks merge into one ontology, which is assessed both symbolically and with retrieval, producing a finding that traces back to a requirement.">
      {frameworks.map((f, i) => (
        <Box key={f} x={2} y={16 + i * 52} w={112} h={38} label={f} small />
      ))}
      {frameworks.map((f, i) => (
        <Arrow key={f} d={`M118 ${35 + i * 52} C 144 ${35 + i * 52}, 146 115, 168 115`} />
      ))}
      <Box x={172} y={88} w={112} h={54} label="OWL ontology" sub="207 requirements" fill={MARK} />
      <Arrow d="M288 104 C 312 104, 312 62, 336 62" />
      <Arrow d="M288 126 C 312 126, 312 170, 336 170" />
      <Box x={340} y={38} w={112} h={48} label="SHACL rules" sub="symbolic pass" />
      <Box x={340} y={146} w={112} h={48} label="RAG pipeline" sub="LLM assisted" />
      <Arrow d="M456 62 C 478 62, 478 102, 492 106" />
      <Arrow d="M456 170 C 478 170, 478 132, 492 128" />
      <Box x={496} y={92} w={42} h={48} label="✓" fill={MINT} />
      <text x={517} y={158} textAnchor="middle" fontSize="9.5" fill="#6A5643">traceable</text>
      <text x={517} y={169} textAnchor="middle" fontSize="9.5" fill="#6A5643">finding</text>
    </Frame>
  );
}

function AuditAI() {
  const steps: [string, string][] = [
    ["Credit data", "quality checks"],
    ["Model", "scikit-learn"],
    ["Fairness", "3 metrics"],
    ["Risk class", "EU AI Act"],
    ["Audit report", "LLM written"],
  ];
  return (
    <Frame label="A pipeline: credit data, a model, a fairness engine, EU AI Act risk classification, and an LLM-written report, rerun whenever the data changes.">
      {steps.map(([l, s], i) => (
        <Box key={l} x={6 + i * 107} y={62} w={94} h={56} label={l} sub={s} small fill={i === 2 ? MARK : i === 4 ? MINT : "none"} />
      ))}
      {steps.slice(0, -1).map(([l], i) => (
        <Arrow key={l} d={`M${101 + i * 107} 90 H ${99 + (i + 1) * 107}`} />
      ))}
      <Arrow d="M520 120 C 520 176, 520 192, 60 192 C 48 192, 48 176, 48 122" dashed />
      <text x="286" y="186" textAnchor="middle" fontSize="10" fill="#6A5643">rerun on every data refresh</text>
      <text x="6" y="46" fontSize="9.5" fill="#6A5643">input</text>
      <text x="474" y="46" fontSize="9.5" fill="#6A5643">output</text>
    </Frame>
  );
}

function Ignitrix() {
  return (
    <Frame label="Two agents argue: Maya diagnoses, Nash attacks the conclusion, and a collaboration engine reconciles before anything reaches the user. Both read through an MCP retrieval layer.">
      <Box x={16} y={28} w={132} h={54} label="Maya" sub="diagnoses finances" fill={MIST} />
      <Box x={16} y={140} w={132} h={54} label="Nash" sub="attacks the answer" fill={MARK} />
      <Arrow d="M82 86 V 136" />
      <Arrow d="M148 160 C 190 160, 190 68, 150 60" dashed />
      <text x="206" y="124" textAnchor="middle" fontSize="9.5" fill="#6A5643">challenge</text>
      <text x="206" y="135" textAnchor="middle" fontSize="9.5" fill="#6A5643">cycles</text>
      <Arrow d="M152 50 H 258" />
      <Arrow d="M152 172 H 258" />
      <Box x={262} y={82} w={136} h={58} label="Collaboration" sub="reconciles both" />
      <Arrow d="M402 111 H 452" />
      <Box x={456} y={84} w={80} h={54} label="User" fill={MINT} />
      <rect className="node" x={262} y={168} width={136} height={38} fill="none" stroke={INK} strokeWidth="1.4" strokeDasharray="4 4" />
      <text x={330} y={192} textAnchor="middle" fontSize="11" fontWeight="600" fill={INK}>MCP retrieval</text>
      <Arrow d="M330 166 V 146" />
    </Frame>
  );
}

function Eireval() {
  const cells = Array.from({ length: 24 }, (_, i) => i);
  return (
    <Frame label="An evaluation harness: regulation questions run against several models, and every answer is scored into a grid so hallucinations show up as a pattern.">
      <Box x={6} y={76} w={118} h={60} label="Irish and EU" sub="financial regulation" small />
      <Arrow d="M126 106 H 176" />
      <Box x={180} y={76} w={110} h={60} label="Eval harness" sub="repeatable runs" fill={MARK} />
      <Arrow d="M292 106 H 336" />
      {cells.map((c) => {
        const col = c % 8;
        const row = Math.floor(c / 8);
        const good = ![3, 9, 14, 20].includes(c);
        return (
          <rect
            key={c}
            className="node"
            x={340 + col * 24}
            y={64 + row * 24}
            width={19}
            height={19}
            fill={good ? MINT : "#A8322D"}
            stroke={INK}
            strokeWidth="1"
          />
        );
      })}
      <text x={340} y={150} fontSize="9.5" fill="#6A5643">green: grounded answer</text>
      <text x={340} y={163} fontSize="9.5" fill="#6A5643">red: hallucination caught</text>
    </Frame>
  );
}

export const schematics: Record<string, () => JSX.Element> = {
  AIEF,
  AuditAI,
  IGNITRIX: Ignitrix,
  EIREVAL: Eireval,
};
