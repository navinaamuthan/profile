"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { cases, selected, shelves, shelfOf, type Case, type ShelfId } from "@/data/cases";
import { personal } from "@/data/personal";
import { CaseBack, CaseFront, Contents, TitlePlate, pad } from "@/components/casebook/CasePages";
import { Monogram } from "@/components/Ornaments";

type Turn = { dir: 1 | -1; from: number; to: number; go: boolean };
const TURN_MS = 900;

function useWide() {
  const [wide, setWide] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setWide(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return wide;
}

function useCalm() {
  const [calm, setCalm] = useState(false);
  useEffect(() => setCalm(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  return calm;
}

function useShortlist() {
  const [ids, setIds] = useState<string[]>([]);
  useEffect(() => {
    try {
      setIds(JSON.parse(localStorage.getItem("casebook-shortlist") || "[]"));
    } catch {}
  }, []);
  const toggle = (id: string) =>
    setIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem("casebook-shortlist", JSON.stringify(next));
      } catch {}
      return next;
    });
  return { ids, toggle, clear: () => { setIds([]); try { localStorage.removeItem("casebook-shortlist"); } catch {} } };
}

/**
 * The casebook: an antique book you open, leaf through and bookmark.
 * Each spread is one case: the brief and findings on the left, the approach,
 * trade-offs and evidence on the right. On small screens it becomes a single
 * page that turns. A plain ledger view lists every case for a quick scan,
 * and is the accessible way through for anyone who prefers a list.
 */
export default function Casebook() {
  const wide = useWide();
  const calm = useCalm();
  const { ids: starred, toggle: star, clear } = useShortlist();

  const [view, setView] = useState<"book" | "ledger">("book");
  const [shelf, setShelfRaw] = useState<ShelfId | "all" | "selected">("all");
  const [q, setQRaw] = useState("");
  // filtering returns the book to its contents
  const setShelf = (v: ShelfId | "all" | "selected") => {
    setShelfRaw(v);
    setPage(0);
    setTurn(null);
  };
  const setQ = (v: string) => {
    setQRaw(v);
    setPage(0);
    setTurn(null);
  };
  const [open, setOpen] = useState(false);
  const [opening, setOpening] = useState(false);
  const [page, setPage] = useState(0);
  const [turn, setTurn] = useState<Turn | null>(null);
  const [listOpen, setListOpen] = useState(false);
  const bookRef = useRef<HTMLDivElement>(null);

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return cases.filter(
      (c) =>
        (shelf === "all" || (shelf === "selected" ? c.featured : c.shelf === shelf)) &&
        (!term || [c.title, c.tagline, c.brief, c.tech.join(" "), c.stamp].join(" ").toLowerCase().includes(term))
    );
  }, [shelf, q]);

  const last = list.length; // spreads: 0 is contents, 1..n are cases

  // deep links: /projects#work-aief opens the book at that case
  useEffect(() => {
    const go = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const i = cases.findIndex((c) => c.id === id);
      if (i >= 0) {
        setShelfRaw("all");
        setQRaw("");
        setView("book");
        setOpen(true);
        setPage(i + 1);
        requestAnimationFrame(() => bookRef.current?.scrollIntoView({ block: "center", behavior: "smooth" }));
      }
    };
    go();
    window.addEventListener("hashchange", go);
    return () => window.removeEventListener("hashchange", go);
  }, []);

  // keep the address bar on the open case, without adding history entries
  useEffect(() => {
    if (!open) return;
    const c = list[page - 1];
    const url = c ? `#${c.id}` : window.location.pathname;
    window.history.replaceState(null, "", url);
  }, [page, open, list]);

  const goTo = useCallback(
    (to: number) => {
      if (turn || to === page || to < 0 || to > last) return;
      if (!open) setOpen(true);
      if (calm) {
        setPage(to);
        return;
      }
      setTurn({ dir: to > page ? 1 : -1, from: page, to, go: false });
    },
    [turn, page, last, open, calm]
  );

  // start the turn on the next frame, so the leaf renders at its start angle first
  useEffect(() => {
    if (!turn || turn.go) return;
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setTurn((t) => (t ? { ...t, go: true } : t))));
    return () => cancelAnimationFrame(r);
  }, [turn]);

  useEffect(() => {
    if (!turn?.go) return;
    const t = setTimeout(() => {
      setPage(turn.to);
      setTurn(null);
    }, TURN_MS + 30);
    return () => clearTimeout(t);
  }, [turn]);

  const openBook = () => {
    if (open || opening) return;
    if (calm) return setOpen(true);
    setOpening(true);
    setTimeout(() => {
      setOpen(true);
      setOpening(false);
    }, 1100);
  };

  // the cover opens by itself once the book is properly in view
  useEffect(() => {
    if (open || view !== "book" || !bookRef.current) return;
    let t: ReturnType<typeof setTimeout>;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) t = setTimeout(openBook, 700);
        else clearTimeout(t);
      },
      { threshold: 0.6 }
    );
    io.observe(bookRef.current);
    return () => {
      io.disconnect();
      clearTimeout(t);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, view]);

  // keyboard: arrows turn, Home returns to contents
  useEffect(() => {
    if (view !== "book") return;
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "ArrowRight") {
        if (!open) openBook();
        else goTo(page + 1);
      } else if (e.key === "ArrowLeft") goTo(page - 1);
      else if (e.key === "Home" && open) goTo(0);
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // swipe to turn
  const start = useRef<{ x: number; y: number } | null>(null);
  const onDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") return;
    start.current = { x: e.clientX, y: e.clientY };
  };
  const onUp = (e: React.PointerEvent) => {
    const s = start.current;
    start.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (!open) return openBook();
      goTo(page + (dx < 0 ? 1 : -1));
    }
  };


  const folio = (s: number, side: 0 | 1) => s * 2 + 1 + side;

  const left = (s: number) =>
    s === 0 ? (
      <TitlePlate count={cases.length} selectedCount={selected.length} />
    ) : (
      <CaseFront c={list[s - 1]} no={cases.indexOf(list[s - 1]) + 1} folio={folio(s, 0)} starred={starred.includes(list[s - 1].id)} onStar={() => star(list[s - 1].id)} />
    );
  const right = (s: number) => (s === 0 ? <Contents list={list} onGo={goTo} /> : <CaseBack key={list[s - 1].id} c={list[s - 1]} folio={folio(s, 1)} />);

  const current = list[page - 1];
  const status = !open ? "The casebook is closed." : page === 0 ? "Contents." : `Case ${page} of ${last}: ${current?.title}.`;

  const shortlisted = cases.filter((c) => starred.includes(c.id));
  const mailBody = encodeURIComponent(
    `Hi Navina,\n\nI was reading your casebook and would like to talk about:\n\n${shortlisted
      .map((c) => `- ${c.title}: https://navinaamuthan.vercel.app/projects#${c.id}`)
      .join("\n")}\n\n`
  );

  return (
    <div>
      {/* ---------- the desk: header, shelves, search, view switch ---------- */}
      <header className="mx-auto max-w-page px-5 pt-14 md:px-8 lg:pt-20">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-2xl">
            <p className="fell text-[0.86rem] uppercase tracking-[0.14em] text-slate">Projects</p>
            <h1 className="mt-3 text-[clamp(2.8rem,6vw,5.2rem)] leading-[0.98]">Things I have built</h1>
            <p className="mt-5 max-w-[40rem] text-lead text-slate">
              {cases.length} projects from Trinity, industry, hackathons and open source, kept like a casebook. The
              {" "}{selected.length} that matter most come first. Each one opens with its links, then the problem, the
              results and the trade-offs.
            </p>
            <a
              href="https://github.com/navinaamuthan?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-base font-semibold underline-grow"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
                <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
              </svg>
              Every repository on GitHub
            </a>
          </div>
          <div role="group" aria-label="View" className="flex border border-ink">
            {(["book", "ledger"] as const).map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={view === v}
                onClick={() => setView(v)}
                className={`px-4 py-2 text-small font-semibold capitalize transition-colors ${view === v ? "bg-ink text-paper" : "hover:bg-stonedim"}`}
              >
                {v === "book" ? "Book" : "Ledger"}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-9 flex flex-col gap-4 border-y border-stone py-4 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label="Shelves" className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 lg:flex-wrap lg:overflow-visible lg:pb-0">
            <ShelfButton on={shelf === "all"} onClick={() => setShelf("all")} color="#26190F">
              Everything <span className="font-mono text-[0.72rem] opacity-70">{cases.length}</span>
            </ShelfButton>
            <ShelfButton on={shelf === "selected"} onClick={() => setShelf("selected")} color="#7A2230">
              Selected work <span className="font-mono text-[0.72rem] opacity-70">{selected.length}</span>
            </ShelfButton>
            {shelves.map((s) => (
              <ShelfButton key={s.id} on={shelf === s.id} onClick={() => setShelf(s.id)} color={s.ribbon}>
                {s.name}
                <span className="font-mono text-[0.72rem] opacity-70">{cases.filter((c) => c.shelf === s.id).length}</span>
              </ShelfButton>
            ))}
          </div>
          <label className="flex items-center gap-2 border-b border-ink/40 pb-1 focus-within:border-maroon lg:w-64">
            <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0 text-slate" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              <circle cx="7" cy="7" r="4.5" />
              <path d="M10.5 10.5 14 14" />
            </svg>
            <span className="sr-only">Search the cases</span>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search: RAG, fairness, PHP..."
              className="w-full bg-transparent py-1 text-base placeholder:italic placeholder:text-slate/70 focus:outline-none"
            />
          </label>
        </div>
      </header>

      <p className="sr-only" aria-live="polite">
        {view === "book" ? status : `${list.length} cases listed.`}
      </p>

      {view === "ledger" ? (
        <Ledger list={list} starred={starred} onStar={star} onOpen={(i) => { setView("book"); setOpen(true); setPage(i + 1); }} />
      ) : (
        <section aria-label="The casebook, as a book" className="mx-auto max-w-page px-3 pb-24 pt-10 md:px-8">
          <div
            ref={bookRef}
            onPointerDown={onDown}
            onPointerUp={onUp}
            className="turn-scene relative mx-auto touch-pan-y select-text"
            style={{ maxWidth: wide ? 1180 : 620 }}
          >
            <Book
              wide={wide}
              open={open}
              opening={opening}
              page={page}
              turn={turn}
              left={left}
              right={right}
              onOpen={openBook}
              count={cases.length}
            />

            {/* ribbons: one silk marker per shelf, hanging from the head of the book */}
            {open && shelf === "all" && !q && wide && (
              <div className="pointer-events-none absolute -bottom-[46px] left-[54%] right-[6%] flex justify-around" aria-hidden={false}>
                {shelves.map((s) => {
                  const i = list.findIndex((c) => c.shelf === s.id);
                  const here = current?.shelf === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => goTo(i + 1)}
                      title={s.name}
                      aria-label={`Jump to ${s.name}`}
                      className="pointer-events-auto relative w-5 transition-[height] duration-300 hover:h-14"
                      style={{ height: here ? 52 : 38, background: s.ribbon, clipPath: "polygon(0 0,100% 0,100% 100%,50% 82%,0 100%)" }}
                    >
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* controls under the book */}
          <div className="mx-auto mt-14 flex max-w-[1180px] flex-wrap items-center justify-between gap-4">
            <button type="button" onClick={() => goTo(page - 1)} disabled={!open || page === 0} className="btn btn-line !py-2.5 text-small disabled:opacity-30">
              <span aria-hidden>&#8592;</span> Previous
            </button>
            <div className="flex items-center gap-3 text-small text-slate">
              {open ? (
                <>
                  <button type="button" onClick={() => goTo(0)} className="underline-grow">Contents</button>
                  <span className="font-mono text-[0.78rem]">
                    {page === 0 ? "contents" : `case ${pad(page)} / ${pad(last)}`}
                  </span>
                </>
              ) : (
                <span className="italic">Closed. Open it, or press &#8594;</span>
              )}
            </div>
            <button
              type="button"
              onClick={() => (open ? goTo(page + 1) : openBook())}
              disabled={open && page >= last}
              className="btn btn-solid !py-2.5 text-small disabled:opacity-30"
            >
              {open ? "Next" : "Open the book"} <span aria-hidden>&#8594;</span>
            </button>
          </div>
          {open && (
            <div className="mx-auto mt-5 h-[3px] max-w-[1180px] bg-stone" aria-hidden>
              <div className="h-full bg-maroon transition-[width] duration-700" style={{ width: `${last ? (page / last) * 100 : 0}%` }} />
            </div>
          )}
        </section>
      )}

      {/* the shortlist: a recruiter's bookmarks, kept in this browser */}
      {shortlisted.length > 0 && (
        <div className="no-print fixed bottom-5 right-5 z-40">
          {listOpen && (
            <div className="leaf mb-3 w-[19rem] border border-ink/30 p-4 shadow-[0_20px_50px_-20px_rgba(40,20,10,0.6)]">
              <p className="fell text-[0.8rem] uppercase tracking-[0.12em] text-maroon">Your bookmarks</p>
              <ul className="mt-2 space-y-1">
                {shortlisted.map((c) => (
                  <li key={c.id} className="flex items-center justify-between gap-2">
                    <a href={`#${c.id}`} className="font-semibold hover:text-maroon">{c.title}</a>
                    <button type="button" onClick={() => star(c.id)} className="text-micro text-slate hover:text-maroon" aria-label={`Remove ${c.title}`}>
                      remove
                    </button>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                <a href={`mailto:${personal.email}?subject=${encodeURIComponent("About your casebook")}&body=${mailBody}`} className="btn btn-solid !px-3 !py-2 text-small">
                  Ask Navina about these
                </a>
                <button type="button" onClick={clear} className="btn btn-line !px-3 !py-2 text-small">Clear</button>
              </div>
            </div>
          )}
          <button
            type="button"
            onClick={() => setListOpen((o) => !o)}
            aria-expanded={listOpen}
            className="seal ml-auto flex h-16 w-16 flex-col text-center leading-none"
          >
            <span className="font-display text-xl font-semibold">{shortlisted.length}</span>
            <span className="fell mt-0.5 text-[0.58rem]">saved</span>
          </button>
        </div>
      )}
    </div>
  );
}

function ShelfButton({ on, onClick, color, children }: { on: boolean; onClick: () => void; color: string; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border px-3 py-1.5 text-small font-semibold transition-colors ${on ? "text-sheet" : "border-ink/25 hover:border-ink"}`}
      style={on ? { background: color, borderColor: color } : undefined}
    >
      {children}
    </button>
  );
}

/* ------------------------------------------------------------------ */

function Book({
  wide,
  open,
  opening,
  page,
  turn,
  left,
  right,
  onOpen,
  count,
}: {
  wide: boolean;
  open: boolean;
  opening: boolean;
  page: number;
  turn: Turn | null;
  left: (s: number) => React.ReactNode;
  right: (s: number) => React.ReactNode;
  onOpen: () => void;
  count: number;
}) {
  const h = wide ? "clamp(600px, 80vh, 780px)" : "min(78svh, 760px)";
  const closed = !open && !opening;

  if (!wide) {
    // single page: the case front and back read as one long page
    const both = (s: number) => (
      <div className="space-y-2">
        {left(s)}
        <div className="border-t border-brass/40 pt-2">{right(s)}</div>
      </div>
    );
    const base = turn ? (turn.dir === 1 ? turn.to : turn.from) : page;
    const leafShows = turn ? (turn.dir === 1 ? turn.from : turn.to) : null;
    const angle = turn ? (turn.dir === 1 ? (turn.go ? -180 : 0) : turn.go ? 0 : -180) : 0;
    return (
      <div className="relative" style={{ height: h }}>
        <BookBack />
        <Page className="leaf-right absolute inset-0 rounded-r-[6px]" hidden={!!turn}>
          {both(base)}
        </Page>
        {leafShows !== null && (
          <div className="turn-leaf absolute inset-0 z-10" style={{ transform: `rotateY(${angle}deg)` }} aria-hidden>
            <div className="face leaf leaf-right overflow-hidden rounded-r-[6px] p-6">{both(leafShows)}</div>
            <div className="face back leaf leaf-left rounded-l-[6px]" />
          </div>
        )}
        {(closed || opening) && <Cover count={count} onOpen={onOpen} opening={opening} full />}
      </div>
    );
  }

  // two-page spread
  let baseL = page;
  let baseR = page;
  let leaf: { front: number; back: number; angle: number } | null = null;
  if (turn) {
    if (turn.dir === 1) {
      baseL = turn.from;
      baseR = turn.to;
      leaf = { front: turn.from, back: turn.to, angle: turn.go ? -180 : 0 };
    } else {
      baseL = turn.to;
      baseR = turn.from;
      leaf = { front: turn.to, back: turn.from, angle: turn.go ? 0 : -180 };
    }
  }

  return (
    <div
      className="relative transition-transform duration-[1100ms] ease-[cubic-bezier(0.65,0,0.35,1)]"
      style={{ height: h, transform: closed ? "translateX(-25%)" : "none" }}
    >
      <BookBack half={closed} />
      {/* left page */}
      <Page className="leaf-left absolute inset-y-0 left-0 w-1/2 rounded-l-[6px]" hidden={closed || opening || !!leaf}>
        {left(baseL)}
      </Page>
      {/* right page */}
      <Page className="leaf-right absolute inset-y-0 right-0 w-1/2 rounded-r-[6px]" hidden={closed || !!leaf}>
        {right(baseR)}
      </Page>
      {/* during a turn the base pages are static copies; the live ones return when it lands */}
      {leaf && (
        <>
          <div className="leaf leaf-left absolute inset-y-0 left-0 w-1/2 overflow-hidden rounded-l-[6px] px-10 py-9" aria-hidden>
            {left(baseL)}
          </div>
          <div className="leaf leaf-right absolute inset-y-0 right-0 w-1/2 overflow-hidden rounded-r-[6px] px-10 py-9" aria-hidden>
            {right(baseR)}
          </div>
          <div className="turn-leaf absolute inset-y-0 left-1/2 z-10 w-1/2" style={{ transform: `rotateY(${leaf.angle}deg)` }} aria-hidden>
            <div className="face leaf leaf-right overflow-hidden rounded-r-[6px] px-10 py-9 shadow-[-8px_0_24px_-12px_rgba(40,20,10,0.5)]">{right(leaf.front)}</div>
            <div className="face back leaf leaf-left overflow-hidden rounded-l-[6px] px-10 py-9">{left(leaf.back)}</div>
          </div>
        </>
      )}
      {/* gutter shadow */}
      <span className="pointer-events-none absolute inset-y-0 left-1/2 z-20 w-16 -translate-x-1/2 bg-[linear-gradient(90deg,transparent,rgba(60,35,15,0.22)_45%,rgba(60,35,15,0.3)_50%,rgba(60,35,15,0.22)_55%,transparent)]" aria-hidden />
      {(closed || opening) && (
        <div className="absolute inset-y-0 right-0 z-30 w-1/2">
          <Cover count={count} onOpen={onOpen} opening={opening} titleBack={left(0)} />
        </div>
      )}
    </div>
  );
}

function Page({ className, hidden, children }: { className: string; hidden: boolean; children: React.ReactNode }) {
  return (
    <div className={`leaf overflow-y-auto overscroll-contain px-6 py-7 md:px-10 md:py-9 ${className} ${hidden ? "invisible" : ""}`}>
      {children}
    </div>
  );
}

/** The boards and the page block edge visible beneath the leaves. */
function BookBack({ half = false }: { half?: boolean }) {
  return (
    <>
      <div
        className="leather absolute -inset-3 rounded-[10px] shadow-[0_40px_70px_-30px_rgba(40,20,10,0.75)] transition-[left] duration-[1100ms] md:-inset-4"
        style={half ? { left: "calc(50% - 6px)" } : undefined}
        aria-hidden
      />
      <div
        className="absolute -bottom-1.5 left-1 right-1 h-2 rounded-b-[4px]"
        style={{ background: "repeating-linear-gradient(180deg,#e9dcc0 0 1px,#cdb98f 1px 2px)" }}
        aria-hidden
      />
      {/* the page block, seen from the fore-edge */}
      <div
        className="absolute -right-1.5 bottom-1 top-1 w-1.5 rounded-r-[3px]"
        style={{ background: "repeating-linear-gradient(90deg,#efe4cb 0 1px,#cbb68b 1px 2px)" }}
        aria-hidden
      />
    </>
  );
}

function Cover({
  count,
  onOpen,
  opening,
  full = false,
  titleBack,
}: {
  count: number;
  onOpen: () => void;
  opening: boolean;
  full?: boolean;
  titleBack?: React.ReactNode;
}) {
  return (
    <div className="turn-leaf absolute inset-0" style={{ transform: opening ? "rotateY(-180deg)" : "rotateY(0deg)", transitionDuration: "1100ms" }}>
      <button
        type="button"
        onClick={onOpen}
        className={`face leather group flex flex-col items-center justify-center overflow-hidden ${full ? "rounded-[6px]" : "rounded-r-[8px]"} text-center shadow-[0_30px_60px_-25px_rgba(30,10,5,0.9)]`}
        aria-label="Open the casebook"
      >
        {/* a blind-stamped border, pressed into the cloth */}
        <span className="pointer-events-none absolute inset-5 rounded-[3px] border border-black/25 shadow-[0_1px_0_rgba(255,220,170,0.08)]" aria-hidden />
        {/* spine shadow and a worn hinge */}
        <span className="pointer-events-none absolute inset-y-0 left-0 w-7 bg-[linear-gradient(90deg,rgba(0,0,0,0.5),rgba(0,0,0,0.12)_70%,rgba(255,220,170,0.06))]" aria-hidden />

        <Monogram />
        {/* a paper label, typed and pasted on */}
        <span className="relative mt-8 rotate-[-0.6deg] bg-[#efe3c8] px-7 py-4 text-ink shadow-[0_1px_2px_rgba(0,0,0,0.45)] [background-image:var(--grain)]">
          <span className="fell block text-[0.74rem] uppercase tracking-[0.18em] text-slate">Projects</span>
          <span className="mt-1 block font-display text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold leading-none">N. G. Amuthan</span>
          <span className="fell mt-2 block text-[0.78rem] text-slate">{count} cases, 2021 to 2026</span>
        </span>
        <span className="mt-10 inline-flex items-center gap-2 rounded-[3px] border border-[#efe3c8]/40 px-4 py-2 text-small font-semibold text-[#efe3c8] transition-colors group-hover:bg-[#efe3c8] group-hover:text-leather">
          Open the book <span aria-hidden>&#8594;</span>
        </span>
        {/* a cloth tab with a press stud */}
        <span className="absolute right-0 top-1/2 flex h-12 w-6 -translate-y-1/2 items-center justify-center rounded-l-[4px] bg-[#3a2117] shadow-[-1px_1px_3px_rgba(0,0,0,0.5)]" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-[linear-gradient(135deg,#d9bf86,#8a6a33)]" />
        </span>
      </button>
      <div className="face back leaf leaf-left overflow-hidden rounded-l-[6px] px-10 py-9" aria-hidden>
        {titleBack}
      </div>
    </div>
  );
}

function Ledger({
  list,
  starred,
  onStar,
  onOpen,
}: {
  list: Case[];
  starred: string[];
  onStar: (id: string) => void;
  onOpen: (i: number) => void;
}) {
  return (
    <section aria-label="The casebook, as a ledger" className="mx-auto max-w-page px-5 pb-24 pt-8 md:px-8">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[46rem] border-collapse text-left">
          <thead>
            <tr className="fell border-b-2 border-ink text-[0.8rem] uppercase tracking-[0.1em] text-slate">
              <th scope="col" className="py-2 pr-3 font-normal">No.</th>
              <th scope="col" className="py-2 pr-3 font-normal">Case</th>
              <th scope="col" className="py-2 pr-3 font-normal">Area</th>
              <th scope="col" className="py-2 pr-3 font-normal">Year</th>
              <th scope="col" className="py-2 pr-3 font-normal">Outcome</th>
              <th scope="col" className="py-2 font-normal"><span className="sr-only">Links</span></th>
            </tr>
          </thead>
          <tbody>
            {list.map((c, i) => {
              const s = shelfOf(c.shelf);
              return (
                <tr key={c.id} className="group border-b border-stone align-top transition-colors hover:bg-sheet/60">
                  <td className="py-3 pr-3 font-mono text-[0.78rem] text-slate">{pad(cases.indexOf(c) + 1)}</td>
                  <td className="py-3 pr-3">
                    <button type="button" onClick={() => onOpen(i)} className="text-left">
                      <span className="font-display text-[1.2rem] font-semibold group-hover:text-maroon">{c.title}</span>
                      <span className="block max-w-[40rem] text-small text-slate">{c.tagline}</span>
                    </button>
                  </td>
                  <td className="whitespace-nowrap py-3 pr-3 text-small" style={{ color: s.ribbon }}>
                    {s.name}
                  </td>
                  <td className="py-3 pr-3 font-mono text-[0.78rem]">{c.year}</td>
                  <td className="py-3 pr-3 text-small font-semibold">{c.stamp}</td>
                  <td className="whitespace-nowrap py-3 text-small">
                    <span className="flex gap-3">
                      {c.repo && <a href={c.repo} target="_blank" rel="noopener noreferrer" className="underline-grow">Source</a>}
                      {c.live && <a href={c.live} target="_blank" rel="noopener noreferrer" className="underline-grow">Live</a>}
                      <button type="button" onClick={() => onStar(c.id)} aria-pressed={starred.includes(c.id)} aria-label={`Shortlist ${c.title}`} className={starred.includes(c.id) ? "text-maroon" : "text-slate hover:text-maroon"}>
                        {starred.includes(c.id) ? "★" : "☆"}
                      </button>
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
