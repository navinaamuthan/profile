"use client";

import { useState } from "react";
import { type Case, shelfOf, shelves, type ShelfId } from "@/data/cases";
import { Fleuron } from "@/components/Ornaments";

export const pad = (n: number) => String(n).padStart(2, "0");

const GH =
  "M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z";

function Folio({ n, side }: { n: number; side: "l" | "r" }) {
  return (
    <p className={`mt-auto pt-6 text-center font-display text-small italic text-slate ${side === "l" ? "md:text-left" : "md:text-right"}`} aria-hidden>
      {n}
    </p>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-6">
      <h4 className="fell text-[0.8rem] uppercase tracking-[0.12em] text-slate">{title}</h4>
      <div className="mt-1.5">{children}</div>
    </section>
  );
}

/** The links sit at the top of every case, so nobody has to hunt for them. */
function Links({ c }: { c: Case }) {
  if (!c.repo && !c.live) {
    return <p className="mt-4 text-small italic text-slate">Code not public yet. Ask me for a walkthrough.</p>;
  }
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {c.repo && (
        <a href={c.repo} target="_blank" rel="noopener noreferrer" className="btn btn-solid !gap-2 !px-3.5 !py-2 text-small">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
            <path d={GH} />
          </svg>
          View the code
        </a>
      )}
      {c.live && (
        <a href={c.live} target="_blank" rel="noopener noreferrer" className="btn btn-line !gap-2 !px-3.5 !py-2 text-small">
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
            <path d="M6 3H3v10h10v-3M9 2h5v5M14 2 7 9" />
          </svg>
          Try it live
        </a>
      )}
    </div>
  );
}

/** Left page of a case: what it is, where to see it, the problem and the results. */
export function CaseFront({
  c,
  no,
  folio,
  starred,
  onStar,
}: {
  c: Case;
  no: number;
  folio: number;
  starred: boolean;
  onStar: () => void;
}) {
  const shelf = shelfOf(c.shelf);
  return (
    <div className="flex min-h-full flex-col">
      <div className="flex items-start justify-between gap-4">
        <p className="fell text-[0.86rem] text-slate">
          No. {pad(no)} &#8212; {shelf.name}, {c.year}
        </p>
        <span className="stamp shrink-0" style={{ color: c.featured ? "#7A2230" : "#4A3A2A" }}>
          {c.stamp}
        </span>
      </div>

      <h3 className="mt-4 text-[clamp(2rem,3.4vw,2.8rem)] leading-[1.02] text-ink">{c.title}</h3>
      <p className="mt-2.5 text-[1.12rem] italic leading-snug text-slate">{c.tagline}</p>

      <Links c={c} />

      <Section title="Problem">
        <p className="dropcap text-[1.06rem] leading-relaxed">{c.brief}</p>
      </Section>

      <Section title="Results">
        <ul className="ruled">
          {c.findings.map((f) => (
            <li key={f} className="flex gap-3 text-[1.04rem] leading-[1.6em]">
              <span className="mt-[0.7em] h-1 w-1 shrink-0 rounded-full bg-ink/60" aria-hidden />
              <span className="font-semibold">{f}</span>
            </li>
          ))}
        </ul>
      </Section>

      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-small text-slate">
        {c.role && <span>My role: <span className="text-ink">{c.role}</span></span>}
      </div>

      <div className="mt-5">
        <button
          type="button"
          onClick={onStar}
          aria-pressed={starred}
          className={`inline-flex items-center gap-2 border px-3 py-1.5 text-small font-semibold transition-colors ${
            starred ? "border-maroon bg-maroon text-sheet" : "border-ink/30 hover:border-maroon hover:text-maroon"
          }`}
        >
          <svg viewBox="0 0 16 16" className="h-4 w-4" fill={starred ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.4" aria-hidden>
            <path d="M3.5 1.5h9v13L8 11l-4.5 3.5z" />
          </svg>
          {starred ? "Bookmarked" : "Bookmark this"}
        </button>
      </div>
      <Folio n={folio} side="l" />
    </div>
  );
}

function Terminal({ c }: { c: Case }) {
  const [copied, setCopied] = useState(false);
  const clone = c.repo ? `git clone ${c.repo}.git` : null;
  const copy = async () => {
    if (!clone) return;
    try {
      await navigator.clipboard.writeText(clone);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {}
  };
  const slug = c.id.replace(/^work-/, "");
  return (
    <div className="on-panel mt-4 overflow-hidden rounded-[4px] border border-black/40 bg-[#1d1611] font-mono text-[0.78rem] leading-relaxed text-paper/85">
      <div className="flex items-center justify-between border-b border-paper/10 px-3 py-1.5 text-paper/45">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#c8584a]" />
          <span className="h-2 w-2 rounded-full bg-[#d6a54a]" />
          <span className="h-2 w-2 rounded-full bg-[#6aa261]" />
          <span className="ml-2">~/{slug}</span>
        </span>
        {clone && (
          <button type="button" onClick={copy} className="text-paper/70 underline-grow hover:text-mark">
            {copied ? "copied" : "copy"}
          </button>
        )}
      </div>
      <div className="space-y-1 px-3 py-2.5">
        {clone ? (
          <p className="break-all">
            <span className="text-mark">$</span> {clone}
          </p>
        ) : (
          <p>
            <span className="text-mark">$</span> git remote -v <span className="text-paper/45"># not public yet</span>
          </p>
        )}
        <p>
          <span className="text-mark">$</span> cat STACK
        </p>
        <p className="text-[#C9D8B6]">{c.tech.join("  ")}</p>
        <p>
          <span className="text-mark">$</span> make results
        </p>
        {c.findings.map((f) => (
          <p key={f}>
            <span className="text-[#8FB59E]">&#10003;</span> {f}
          </p>
        ))}
        <p className="caret">
          <span className="text-mark">$</span>
        </p>
      </div>
    </div>
  );
}

/** Right page of a case: how it was built, the trade-offs, what it taught me. */
export function CaseBack({ c, folio }: { c: Case; folio: number }) {
  const [drawer, setDrawer] = useState(false);
  return (
    <div className="flex min-h-full flex-col">
      <Section title="How I built it">
        <p className="text-[1.04rem] leading-relaxed">{c.approach}</p>
      </Section>

      {c.decisions && c.decisions.length > 0 && (
        <Section title="Decisions and trade-offs">
          <ol className="space-y-2">
            {c.decisions.map((d, i) => (
              <li key={d} className="grid grid-cols-[1.6rem_1fr] text-[1.02rem] leading-snug">
                <span className="font-display italic text-slate">{i + 1}.</span>
                <span>{d}</span>
              </li>
            ))}
          </ol>
        </Section>
      )}

      {c.lesson && (
        <blockquote className="mt-6 border-l-2 border-ink/40 pl-4">
          <p className="text-[1.15rem] italic leading-snug">&#8220;{c.lesson}&#8221;</p>
          <p className="fell mt-1 text-[0.78rem] text-slate">what it taught me</p>
        </blockquote>
      )}

      <Section title="Stack">
        <ul className="flex flex-wrap gap-1.5">
          {c.tech.map((t) => (
            <li key={t} className="tile tile-quiet !border-ink/20 !bg-sheet/50 !text-ink/80">
              {t}
            </li>
          ))}
        </ul>
      </Section>

      {c.note && <p className="fell mt-4 text-[0.8rem] text-maroon">Note: {c.note}.</p>}

      <div className="mt-6">
        <button type="button" onClick={() => setDrawer((d) => !d)} aria-expanded={drawer} className="inline-flex items-center gap-2 font-mono text-[0.8rem] text-slate hover:text-ink">
          <span className="text-maroon">&gt;_</span> {drawer ? "close the terminal" : "open in terminal"}
        </button>
      </div>
      {drawer && <Terminal c={c} />}
      <Folio n={folio} side="r" />
    </div>
  );
}

/** The title page, inside the cover. */
export function TitlePlate({ count, selectedCount }: { count: number; selectedCount: number }) {
  return (
    <div className="flex min-h-full flex-col items-center justify-center text-center">
      <p className="fell text-[0.86rem] uppercase tracking-[0.14em] text-slate">Project casebook</p>
      <h2 className="mt-4 text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.02]">Things I have built</h2>
      <p className="mt-3 text-lead italic text-slate">Navina Ganapathy Amuthan</p>
      <Fleuron className="mt-7 w-48" />
      <p className="mt-5 text-small text-slate">
        {selectedCount} selected cases, then the full archive of {count}. 2021 to 2026.
      </p>
      <div className="mt-8 max-w-[22rem] text-small leading-relaxed text-slate">
        <p>
          Turn pages with <kbd className="kbd">&#8592;</kbd> <kbd className="kbd">&#8594;</kbd>, a swipe, or the buttons below.
          Every case starts with its links, then the problem, the results and how it was built.
        </p>
        <p className="mt-3">Bookmark the ones you like and I&apos;ll get a tidy email from you.</p>
      </div>
    </div>
  );
}

/** Contents: the selected work first, then the archive by shelf. */
export function Contents({ list, onGo }: { list: Case[]; onGo: (i: number) => void }) {
  const indexed = list.map((c, i) => ({ c, i }));
  const top = indexed.filter((x) => x.c.featured);
  const groups = [
    ...(top.length ? [{ key: "selected", name: "Selected work", items: top }] : []),
    ...shelves
      .map((s) => ({ key: s.id, name: s.name, items: indexed.filter((x) => !x.c.featured && x.c.shelf === (s.id as ShelfId)) }))
      .filter((g) => g.items.length),
  ];
  return (
    <nav aria-label="Contents" className="flex min-h-full flex-col">
      <h3 className="text-center text-[1.9rem]">Contents</h3>
      <Fleuron className="mx-auto mt-3 w-32" />
      {list.length === 0 && <p className="mt-10 text-center italic text-slate">No case matches that search.</p>}
      <div className="mt-4 space-y-4">
        {groups.map((g, gi) => (
          <div key={g.key}>
            <p className={`fell text-[0.8rem] uppercase tracking-[0.12em] ${gi === 0 && g.key === "selected" ? "text-maroon" : "text-slate"}`}>
              {g.name}
            </p>
            <ul className="mt-1">
              {g.items.map(({ c, i }) => (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => onGo(i + 1)}
                    className="group flex w-full items-baseline gap-2 py-[3px] text-left text-[1.02rem] hover:text-maroon"
                  >
                    <span className={`group-hover:underline ${c.featured ? "font-semibold" : ""}`}>{c.title}</span>
                    {c.featured && <span className="fell text-[0.72rem] text-maroon">{c.stamp}</span>}
                    <span className="mx-1 flex-1 translate-y-[-3px] border-b border-dotted border-ink/30" aria-hidden />
                    <span className="font-display text-small italic text-slate">{(i + 1) * 2 + 1}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  );
}
