"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { personal } from "@/data/personal";
import { cases, shelfOf } from "@/data/cases";
import { pages } from "@/data/pages";
import { useRouter } from "next/navigation";

type Action = { id: string; label: string; group: string; hint?: string; run: () => void };

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const router = useRouter();
  const go = useCallback(
    (path: string) => {
      setOpen(false);
      router.push(path);
    },
    [router]
  );

  const actions: Action[] = useMemo(() => {
    const nav: Action[] = [{ href: "/", label: "Home" }, ...pages, { href: "/about#craft", label: "How I work" }, { href: "/about#fit", label: "What I fit" }].map((p) => ({
      id: `nav-${p.href}`,
      label: p.label,
      group: "Go to",
      run: () => go(p.href),
    }));

    const work: Action[] = cases.map((c) => ({
      id: c.id,
      label: c.title,
      group: "Open a case",
      hint: shelfOf(c.shelf).name,
      run: () => go(`/projects#${c.id}`),
    }));

    const doAction: Action[] = [
      {
        id: "copy",
        label: "Copy email address",
        group: "Do",
        hint: personal.email,
        run: async () => {
          try {
            await navigator.clipboard.writeText(personal.email);
            setToast("Email copied");
          } catch {
            window.location.href = `mailto:${personal.email}`;
          }
          setOpen(false);
        },
      },
      {
        id: "mail",
        label: "Write to Navina",
        group: "Do",
        run: () => {
          window.location.href = `mailto:${personal.email}?subject=Role%20for%20Navina`;
          setOpen(false);
        },
      },
      {
        id: "cv",
        label: "Download the CV",
        group: "Do",
        run: () => {
          window.open(personal.resumeUrl, "_blank");
          setOpen(false);
        },
      },
      {
        id: "li",
        label: "Open LinkedIn",
        group: "Do",
        run: () => {
          window.open(personal.linkedin, "_blank", "noopener");
          setOpen(false);
        },
      },
      {
        id: "gh",
        label: "Open GitHub",
        group: "Do",
        run: () => {
          window.open(personal.github, "_blank", "noopener");
          setOpen(false);
        },
      },
    ];
    return [...doAction, ...nav, ...work];
  }, [go]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter((a) => (a.label + " " + (a.hint ?? "")).toLowerCase().includes(q));
  }, [actions, query]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
        setQuery("");
        setCursor(0);
      }
      if (e.key === "Escape") setOpen(false);
    };
    const onOpen = () => {
      setOpen(true);
      setQuery("");
      setCursor(0);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-palette", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    listRef.current?.querySelectorAll("li")[cursor]?.scrollIntoView({ block: "nearest" });
  }, [cursor]);

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setCursor((c) => (c + 1) % Math.max(results.length, 1));
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setCursor((c) => (c - 1 + results.length) % Math.max(results.length, 1));
    }
    if (e.key === "Enter") {
      e.preventDefault();
      results[cursor]?.run();
    }
  };

  let lastGroup = "";

  return (
    <>
      <AnimatePresence>
        {toast && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            role="status"
            className="fixed bottom-6 left-1/2 z-[80] -translate-x-1/2 bg-ink px-4 py-2.5 text-small font-semibold text-paper"
          >
            {toast}
          </motion.p>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-start justify-center px-4 pt-[12vh]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
          >
            <button
              aria-label="Close the command palette"
              className="absolute inset-0 bg-ink/35 backdrop-blur-[2px]"
              onClick={() => setOpen(false)}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Command palette"
              initial={{ y: -10, scale: 0.985 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: -6, scale: 0.99 }}
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              className="relative w-full max-w-xl border border-ink bg-sheet shadow-[12px_12px_0_rgba(0,0,0,0.12)]"
            >
              <div className="flex items-center gap-3 border-b border-stone px-4">
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setCursor(0);
                  }}
                  onKeyDown={onInputKey}
                  placeholder="Search this site, or jump to a project"
                  aria-label="Search commands"
                  className="w-full bg-transparent py-4 text-base outline-none placeholder:text-slate"
                />
                <span className="kbd shrink-0">esc</span>
              </div>
              <ul ref={listRef} className="max-h-[48vh] overflow-y-auto py-2">
                {results.map((a, i) => {
                  const head = a.group !== lastGroup ? ((lastGroup = a.group), a.group) : null;
                  return (
                    <li key={a.id}>
                      {head && <p className="px-4 pb-1 pt-3 text-micro font-semibold text-slate">{head}</p>}
                      <button
                        onMouseMove={() => setCursor(i)}
                        onClick={a.run}
                        className={`flex w-full items-baseline justify-between gap-4 px-4 py-2.5 text-left text-small ${
                          i === cursor ? "bg-mark" : ""
                        }`}
                      >
                        <span className="font-medium">{a.label}</span>
                        {a.hint && <span className="ident truncate">{a.hint}</span>}
                      </button>
                    </li>
                  );
                })}
                {results.length === 0 && (
                  <li className="px-4 py-6 text-small text-slate">
                    Nothing matches that. Try a project name, or &ldquo;email&rdquo;.
                  </li>
                )}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
