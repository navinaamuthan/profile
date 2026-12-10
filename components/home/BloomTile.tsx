"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";

/**
 * A home-screen tile that opens its page by growing to fill the screen.
 * The growing panel takes the tile's own colour, then the new page fades in
 * underneath it, so the tile reads as a door rather than a link.
 */
export default function BloomTile({
  href,
  label,
  className = "",
  children,
}: {
  href: string;
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const open = (e: React.MouseEvent | React.KeyboardEvent) => {
    // inner links and controls handle themselves
    if ((e.target as HTMLElement).closest("a,button,input")) return;
    if ("metaKey" in e && (e.metaKey || e.ctrlKey)) {
      window.open(href, "_blank");
      return;
    }
    const el = ref.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!el || reduce) {
      router.push(href);
      return;
    }
    router.prefetch(href);
    const r = el.getBoundingClientRect();
    const bg = getComputedStyle(el).backgroundColor;
    const layer = document.createElement("div");
    Object.assign(layer.style, {
      position: "fixed",
      left: `${r.left}px`,
      top: `${r.top}px`,
      width: `${r.width}px`,
      height: `${r.height}px`,
      background: bg === "rgba(0, 0, 0, 0)" ? "#FAFAF8" : bg,
      border: "1px solid #000",
      zIndex: "120",
      pointerEvents: "none",
    } as CSSStyleDeclaration);
    document.body.appendChild(layer);
    const grow = layer.animate(
      [
        { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` },
        { left: "0px", top: "0px", width: "100vw", height: "100vh" },
      ],
      { duration: 520, easing: "cubic-bezier(0.65, 0, 0.35, 1)", fill: "forwards" }
    );
    grow.onfinish = () => {
      router.push(href);
      window.scrollTo(0, 0);
      setTimeout(() => {
        const fade = layer.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, fill: "forwards" });
        fade.onfinish = () => layer.remove();
      }, 260);
    };
  };

  return (
    <div
      ref={ref}
      role="link"
      tabIndex={0}
      aria-label={`Open ${label}`}
      onClick={open}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), open(e))}
      className={`group relative cursor-pointer overflow-hidden border border-ink transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-[3px] hover:shadow-[0_22px_40px_-26px_rgba(0,0,0,0.7)] ${className}`}
    >
      {children}
      <span className="pointer-events-none absolute bottom-3 right-3 flex h-7 w-7 items-center justify-center border border-current opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
          <path d="M4 12 12 4M6 4h6v6" />
        </svg>
      </span>
    </div>
  );
}
