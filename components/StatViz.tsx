"use client";

import { motion } from "motion/react";

export type Viz =
  | { kind: "bar"; value: number; caption?: string }
  | { kind: "delta"; from: number; to: number; max: number }
  | { kind: "grid"; filled: number; total: number };

const ease = [0.16, 1, 0.3, 1] as const;

/** Small, honest pictures of the number beside them. No axes, no chrome. */
export default function StatViz({ viz, delay = 0 }: { viz: Viz; delay?: number }) {
  if (viz.kind === "bar") {
    return (
      <svg viewBox="0 0 160 10" className="mt-3 w-full max-w-[13rem]" aria-hidden>
        <rect x="0" y="3" width="160" height="4" fill="#D5C29C" />
        <motion.rect
          x="0"
          y="0"
          height="10"
          fill="#E2A43A"
          stroke="#26190F"
          strokeWidth="1"
          initial={{ width: 0 }}
          whileInView={{ width: 160 * Math.min(viz.value, 1) }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.8, delay, ease }}
        />
      </svg>
    );
  }

  if (viz.kind === "delta") {
    const w = (v: number) => (v / viz.max) * 150;
    return (
      <svg viewBox="0 0 160 30" className="mt-3 w-full max-w-[13rem]" aria-hidden>
        <motion.rect
          x="0" y="1" height="10" fill="#D5C29C" stroke="#26190F" strokeWidth="1"
          initial={{ width: 0 }}
          whileInView={{ width: w(viz.from) }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, delay, ease }}
        />
        <motion.rect
          x="0" y="17" height="10" fill="#E2A43A" stroke="#26190F" strokeWidth="1"
          initial={{ width: 0 }}
          whileInView={{ width: w(viz.to) }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.75, delay: delay + 0.15, ease }}
        />
      </svg>
    );
  }

  const cols = 12;
  const cells = Array.from({ length: viz.total }, (_, i) => i);
  return (
    <svg
      viewBox={`0 0 160 ${Math.ceil(viz.total / cols) * 13}`}
      className="mt-3 w-full max-w-[13rem]"
      aria-hidden
    >
      {cells.map((c) => (
        <motion.rect
          key={c}
          x={(c % cols) * 13.3}
          y={Math.floor(c / cols) * 13}
          width="9"
          height="9"
          fill={c < viz.filled ? "#E2A43A" : "none"}
          stroke="#26190F"
          strokeWidth="1"
          initial={{ opacity: 0, scale: 0.4 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.3, delay: delay + c * 0.012, ease }}
        />
      ))}
    </svg>
  );
}
