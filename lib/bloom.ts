/**
 * Grow an element to fill the screen in its own colour, then navigate.
 * The new page fades in under the panel, so a link reads as a door opening.
 */
export function bloom(el: HTMLElement, href: string, push: (h: string) => void, colour?: string) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    push(href);
    return;
  }
  const r = el.getBoundingClientRect();
  const bg = colour ?? getComputedStyle(el).backgroundColor;
  const layer = document.createElement("div");
  Object.assign(layer.style, {
    position: "fixed",
    left: `${r.left}px`,
    top: `${r.top}px`,
    width: `${r.width}px`,
    height: `${r.height}px`,
    background: !bg || bg === "rgba(0, 0, 0, 0)" ? "#F3EAD6" : bg,
    zIndex: "120",
    pointerEvents: "none",
  });
  document.body.appendChild(layer);
  const grow = layer.animate(
    [
      { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` },
      { left: "0px", top: "0px", width: "100vw", height: "100vh" },
    ],
    { duration: 560, easing: "cubic-bezier(0.65, 0, 0.35, 1)", fill: "forwards" }
  );
  grow.onfinish = () => {
    push(href);
    window.scrollTo(0, 0);
    setTimeout(() => {
      const fade = layer.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, fill: "forwards" });
      fade.onfinish = () => layer.remove();
    }, 280);
  };
}
