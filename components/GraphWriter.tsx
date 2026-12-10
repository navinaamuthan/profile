"use client";

import { useMemo, useState } from "react";
import { FONT } from "@/data/graphFont";
import { personal } from "@/data/personal";

const COLS = 53;
const ROWS = 7;
const YEAR = 2026;
const presets = ["NAVINA", "HIRE ME", "hello :)", "AI ♥"];
const shades = ["#C9A400", "#E8C21F", "#FFE24A"];
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Same layout rule as hello-graph: glyphs side by side, one blank column between. */
function render(text: string): string[] | null {
  const rows = Array<string>(ROWS).fill("");
  Array.from(text).forEach((raw, i) => {
    const ch = FONT[raw] ? raw : FONT[raw.toUpperCase()] ? raw.toUpperCase() : " ";
    for (let r = 0; r < ROWS; r++) rows[r] += (i ? "." : "") + FONT[ch][r];
  });
  return rows;
}

// the Sunday on or before 1 January, so column 0 is the graph's first week
const start = (() => {
  const d = new Date(Date.UTC(YEAR, 0, 1));
  d.setUTCDate(d.getUTCDate() - d.getUTCDay());
  return d;
})();
const dateOf = (c: number, r: number) => {
  const d = new Date(start);
  d.setUTCDate(d.getUTCDate() + c * 7 + r);
  return d;
};
const fmt = (d: Date) => d.toLocaleDateString("en-IE", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export default function GraphWriter({ compact = false }: { compact?: boolean }) {
  const [text, setText] = useState("NAVINA");
  const rows = useMemo(() => render(text), [text]);
  const width = rows?.[0].length ?? 0;
  const fits = width <= COLS - 2;
  const offset = Math.max(1, Math.floor((COLS - width) / 2));

  const lit = (c: number, r: number) => {
    if (!rows || !fits) return false;
    const x = c - offset;
    return x >= 0 && x < width && rows[r][x] === "#";
  };

  const count = useMemo(() => {
    if (!rows || !fits) return 0;
    return rows.reduce((n, row) => n + Array.from(row).filter((p) => p === "#").length, 0);
  }, [rows, fits]);

  const monthCols = useMemo(() => {
    const out: { c: number; m: string }[] = [];
    let last = -1;
    for (let c = 0; c < COLS; c++) {
      const m = dateOf(c, 0).getUTCMonth();
      if (m !== last && dateOf(c, 0).getUTCFullYear() === YEAR) {
        out.push({ c, m: months[m] });
        last = m;
      }
    }
    return out;
  }, []);

  return (
    <div className={compact ? "flex h-full flex-col" : "border border-paper/20 bg-paper/[0.03] p-5 lg:p-7"}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className={`font-display font-bold leading-tight text-paper ${compact ? "text-[1.15rem]" : "text-[1.6rem]"}`}>
            Write on my graph
          </p>
          {!compact && (
            <p className="mt-1 max-w-[52ch] text-small text-paper/60">
              Type something and it draws the way GitHub fills a contribution graph, one square a day.
            </p>
          )}
        </div>
        <p className="ident !text-paper/50">
          {fits ? `${count} squares lit in ${YEAR}` : "Too wide for one year. Try fewer letters."}
        </p>
      </div>

      <div className={compact ? "mt-2 flex-1" : "mt-5 overflow-x-auto pb-1"}>
        <div className={compact ? "" : "min-w-[640px]"}>
          <div className={`relative ml-8 h-4 ${compact ? "hidden" : ""}`}>
            {monthCols.map(({ c, m }) => (
              <span
                key={m}
                className="ident absolute top-0 !text-[10.5px] !text-paper/45"
                style={{ left: `${(c / COLS) * 100}%` }}
              >
                {m}
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <div className={`ident w-6 shrink-0 flex-col justify-between py-[2px] !text-[10px] !text-paper/40 ${compact ? "hidden" : "flex"}`}>
              {["", "Mon", "", "Wed", "", "Fri", ""].map((d, i) => (
                <span key={i} className="leading-none">
                  {d}
                </span>
              ))}
            </div>
            <div
              className={`grid flex-1 ${compact ? "gap-[2px]" : "gap-[3px]"}`}
              style={{ gridTemplateRows: `repeat(${ROWS}, 1fr)`, gridAutoFlow: "column", gridAutoColumns: "1fr" }}
              role="img"
              aria-label={fits ? `A contribution graph spelling ${text}` : "An empty contribution graph"}
            >
              {Array.from({ length: COLS * ROWS }, (_, i) => {
                const c = Math.floor(i / ROWS);
                const r = i % ROWS;
                const on = lit(c, r);
                const shade = shades[(c * 7 + r * 3) % shades.length];
                return (
                  <span
                    key={i}
                    title={on ? `${fmt(dateOf(c, r))}: lit` : fmt(dateOf(c, r))}
                    className="aspect-square rounded-[2px] transition-[background-color,transform] duration-300 hover:scale-125"
                    style={{
                      background: on ? shade : "rgba(250,250,248,0.07)",
                      transitionDelay: `${c * 11}ms`,
                    }}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className={`flex flex-wrap items-center gap-2 ${compact ? "mt-2.5" : "mt-5"}`}>
        <label className="sr-only" htmlFor="graph-text">
          Text to draw
        </label>
        <input
          id="graph-text"
          value={text}
          maxLength={14}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a word"
          className={`${compact ? "w-32 py-1.5" : "w-48 py-2"} border border-paper/30 bg-transparent px-3 font-mono text-small text-paper outline-none placeholder:text-paper/35 focus:border-mark`}
        />
        {(compact ? presets.slice(0, 3) : presets).map((p) => (
          <button
            key={p}
            onClick={() => setText(p)}
            className={`tile ${p === text ? "border-mark bg-mark text-ink" : "tile-quiet hover:border-mark hover:text-mark"}`}
          >
            {p}
          </button>
        ))}
        <a
          href={personal.github}
          target="_blank"
          rel="noopener noreferrer"
          className={`ml-auto text-small font-semibold text-paper/70 underline-grow hover:text-mark ${compact ? "hidden xl:inline" : ""}`}
        >
          See my real graph on GitHub
        </a>
      </div>
      <p className={`mt-3 text-micro text-paper/35 ${compact ? "hidden" : ""}`}>
        Pixel font from{" "}
        <a href="https://github.com/lushkiwi/hello-graph" target="_blank" rel="noopener noreferrer" className="underline-grow">
          hello-graph
        </a>{" "}
        by Shikhar Joshi, MIT licence.
      </p>
    </div>
  );
}
