"use client";

import { useEffect, useRef, useState } from "react";

/** The parts that do not fit on a CV: index cards pinned to a board. */

const clues = [
  { clue: "Practice that ends lying very still on a mat", answer: "YOGA" },
  { clue: "What every AI answer should do, in my book", answer: "CITE" },
  { clue: "The city this site was built in", answer: "DUBLIN" },
  { clue: "A crossword's hint, or what a good spec gives", answer: "CLUE" },
  { clue: "Ship it, then do this to it, says the governance nerd", answer: "AUDIT" },
];

function Card({
  title,
  label,
  tilt,
  children,
}: {
  title: string;
  label: string;
  tilt: string;
  children: React.ReactNode;
}) {
  return (
    <article
      className={`relative flex flex-col bg-[#fbf5e6] px-6 pb-6 pt-8 shadow-[0_1px_1px_rgba(60,35,15,0.15),0_14px_28px_-16px_rgba(60,35,15,0.55)] transition-transform duration-300 hover:rotate-0 hover:-translate-y-1 ${tilt}`}
      style={{
        backgroundImage:
          "var(--grain), linear-gradient(transparent 3.1rem, rgba(176,60,60,0.35) 3.1rem, rgba(176,60,60,0.35) calc(3.1rem + 1px), transparent calc(3.1rem + 1px)), repeating-linear-gradient(transparent 0 1.55rem, rgba(70,110,160,0.16) 1.55rem calc(1.55rem + 1px))",
        backgroundPosition: "0 0, 0 0, 0 3.1rem",
      }}
    >
      {/* a strip of tape holding the card up */}
      <span
        aria-hidden
        className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-[-3deg] bg-[rgba(235,225,195,0.75)] shadow-[0_1px_2px_rgba(0,0,0,0.12)]"
        style={{ clipPath: "polygon(3% 0,97% 4%,100% 96%,0 100%)" }}
      />
      <p className="fell text-[0.74rem] uppercase tracking-[0.14em] text-slate">{label}</p>
      <h3 className="mt-1 text-[1.6rem] leading-tight">{title}</h3>
      <div className="mt-3 flex flex-1 flex-col text-[1.04rem] leading-[1.55rem]">{children}</div>
    </article>
  );
}

function Breathe() {
  const [on, setOn] = useState(false);
  const [phase, setPhase] = useState(0);
  const phases = ["Breathe in", "Hold", "Breathe out", "Hold"];
  useEffect(() => {
    if (!on) return;
    setPhase(0);
    const t = setInterval(() => setPhase((p) => (p + 1) % 4), 4000);
    const stop = setTimeout(() => setOn(false), 32000);
    return () => {
      clearInterval(t);
      clearTimeout(stop);
    };
  }, [on]);
  const big = on && (phase === 0 || phase === 1);
  return (
    <div className="mt-auto flex items-center gap-4 pt-4">
      <span className="relative flex h-14 w-14 shrink-0 items-center justify-center" aria-hidden>
        <span
          className="absolute rounded-full bg-verdigris/25 ring-1 ring-verdigris/50"
          style={{ inset: big ? 0 : 18, transition: on ? "inset 4s ease-in-out" : "inset 0.4s" }}
        />
        <span className="h-1.5 w-1.5 rounded-full bg-verdigris" />
      </span>
      <div>
        <button type="button" onClick={() => setOn((v) => !v)} className="text-small font-semibold underline-grow" aria-pressed={on}>
          {on ? "Stop" : "Breathe with me"}
        </button>
        <p className="fell text-[0.8rem] text-slate" aria-live="polite">
          {on ? phases[phase] : "Four counts in, hold, out, hold"}
        </p>
      </div>
    </div>
  );
}

function Crossword() {
  const [n, setN] = useState(0);
  const { clue, answer } = clues[n];
  const [letters, setLetters] = useState<string[]>(() => Array(answer.length).fill(""));
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  useEffect(() => setLetters(Array(clues[n].answer.length).fill("")), [n]);
  const solved = letters.join("") === answer;
  const set = (i: number, v: string) => {
    const ch = v.slice(-1).toUpperCase().replace(/[^A-Z]/g, "");
    setLetters((l) => l.map((x, j) => (j === i ? ch : x)));
    if (ch && i < answer.length - 1) refs.current[i + 1]?.focus();
  };
  const reveal = () => {
    const i = letters.findIndex((x, j) => x !== answer[j]);
    if (i >= 0) setLetters((l) => l.map((x, j) => (j === i ? answer[j] : x)));
  };
  return (
    <div className="mt-auto pt-3">
      <p className="text-[0.98rem] italic">
        {clue} <span className="not-italic text-slate">({answer.length})</span>
      </p>
      <div className="mt-2 flex gap-1" role="group" aria-label={`Answer, ${answer.length} letters`}>
        {letters.map((l, i) => (
          <input
            key={`${n}-${i}`}
            ref={(el) => {
              refs.current[i] = el;
            }}
            value={l}
            onChange={(e) => set(i, e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Backspace" && !l && i > 0) refs.current[i - 1]?.focus();
            }}
            maxLength={2}
            aria-label={`Letter ${i + 1}`}
            className={`h-9 w-9 border text-center font-display text-lg font-semibold uppercase outline-none transition-colors focus:border-maroon focus:bg-white ${
              solved ? "border-verdigris bg-verdigris/15 text-verdigris" : "border-ink/50 bg-white/70"
            }`}
          />
        ))}
      </div>
      <div className="mt-2 flex items-center gap-4 text-small">
        <span aria-live="polite" className={solved ? "font-semibold text-verdigris" : "text-slate"}>
          {solved ? "Solved. Nicely done." : ""}
        </span>
        {!solved && (
          <button type="button" onClick={reveal} className="text-slate underline-grow hover:text-ink">
            Reveal a letter
          </button>
        )}
        <button type="button" onClick={() => setN((x) => (x + 1) % clues.length)} className="font-semibold underline-grow">
          {solved ? "Next clue" : "Skip"}
        </button>
      </div>
    </div>
  );
}

export default function OffTheClock() {
  return (
    <section id="off-the-clock" aria-labelledby="off" className="scroll-mt-20 px-6 pb-24 pt-10 md:px-10">
      <div className="mx-auto max-w-page">
        <div className="max-w-2xl">
          <p className="fell text-[0.86rem] uppercase tracking-[0.14em] text-slate">Off the clock</p>
          <h2 id="off" className="mt-3 text-[clamp(2.4rem,4.6vw,3.8rem)] leading-[1]">The parts that don&apos;t fit on a CV</h2>
          <p className="mt-4 text-lead text-slate">They are also, oddly, where most of my work habits came from.</p>
        </div>
        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          <Card label="Writing" title="I write" tilt="rotate-[-1.2deg]">
            <p>
              Fiction and essays, mostly late at night. Writing is how I think, which is why my specs read like stories
              and my stories have too many footnotes.
            </p>
            <p className="mt-auto pt-4 font-mono text-[0.78rem] text-slate">
              draft_v4_final_FINAL.docx
            </p>
          </Card>
          <Card label="Yoga" title="Certified instructor" tilt="rotate-[0.8deg]">
            <p>
              I teach yoga. It taught me that calm under pressure is a skill you practise, which is useful on launch
              day and in a hackathon final.
            </p>
            <Breathe />
          </Card>
          <Card label="Public speaking" title="Give me a mic" tilt="rotate-[-0.5deg]">
            <p>
              Workshops in eight schools as IEEE Women in Engineering chair, pitches at two national hackathon finals,
              and class rep for 300+ postgraduates. I like a room that asks hard questions.
            </p>
            <p className="mt-auto pt-4 text-small italic text-slate">Happy to speak at your meetup.</p>
          </Card>
          <Card label="Crosswords" title="Daily solver" tilt="rotate-[1.4deg]">
            <p>Pen, not pencil. Try one of mine:</p>
            <Crossword />
          </Card>
        </div>
      </div>
    </section>
  );
}
