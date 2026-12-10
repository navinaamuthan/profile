"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Story from "@/components/story/Story";
import HomeNav from "@/components/story/HomeNav";
import StoryHero from "@/components/story/StoryHero";

type Phase = "boot" | "intro" | "live";
const SCALE = 0.58; // the screen's size relative to the viewport while the lid opens

/**
 * First visit on a desktop: a laptop opens, its screen wakes, and the camera
 * pushes in until the screen is the page. The screen shows the real home
 * screen at the viewport's own aspect, so the hand-off is seamless.
 * Skipped on small screens, for reduced motion, and after the first visit.
 */
export default function HomeStage() {
  const [phase, setPhase] = useState<Phase>("boot");
  const [vp, setVp] = useState({ w: 1440, h: 900 });
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const big = window.innerWidth >= 1024 && window.innerHeight >= 600;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem("intro-seen") === "1";
    } catch {}
    setVp({ w: window.innerWidth, h: window.innerHeight });
    setPhase(big && !calm && !seen ? "intro" : "live");
  }, []);

  useEffect(() => {
    if (phase === "intro") {
      window.scrollTo(0, 0);
      document.documentElement.style.overflow = "hidden";
    } else {
      document.documentElement.style.overflow = "";
    }
    if (phase === "live") requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [phase]);

  const finish = () => {
    try {
      sessionStorage.setItem("intro-seen", "1");
    } catch {}
    setPhase("live");
  };

  useEffect(() => {
    if (phase !== "intro" || !stage.current) return;
    const root = stage.current;
    const sw = vp.w * SCALE;
    const sh = vp.h * SCALE;
    const bezel = 14;
    const lidTop = vp.h * 0.5 - (sh + bezel * 2) * 0.58;
    const screenCx = vp.w / 2;
    const screenCy = lidTop + bezel + sh / 2;

    const ctx = gsap.context(() => {
      gsap.set(".camera", { transformOrigin: `${screenCx}px ${screenCy}px` });
      const tl = gsap.timeline({ onComplete: finish });
      tl.fromTo(".lid", { rotateX: -86 }, { rotateX: 0, duration: 1.35, ease: "power3.out" }, 0.25)
        .fromTo(".base", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, 0)
        .fromTo(".glow", { opacity: 0 }, { opacity: 1, duration: 1 }, 0.9)
        .to(".screen-off", { opacity: 0, duration: 0.55, ease: "power1.out" }, 1.25)
        .fromTo(".boot-line", { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "power2.inOut" }, 1.15)
        .to(".boot-line", { opacity: 0, duration: 0.2 }, 1.4)
        .to(".caption", { opacity: 0, duration: 0.3 }, 2.05)
        .to(".base", { opacity: 0, y: 60, duration: 0.6, ease: "power2.in" }, 2.15)
        .to(".camera", { scale: 1 / SCALE, y: vp.h / 2 - screenCy, duration: 1.05, ease: "expo.inOut" }, 2.15)
        .to(".bezel", { borderColor: "rgba(0,0,0,0)", backgroundColor: "rgba(0,0,0,0)", duration: 0.4 }, 2.85)
        .to(root, { opacity: 0, duration: 0.25 }, 3.2);
    }, root);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const sw = vp.w * SCALE;
  const sh = vp.h * SCALE;
  const bezel = 14;
  const lidTop = vp.h * 0.5 - (sh + bezel * 2) * 0.58;

  return (
    <>
      <div className={phase === "live" ? "" : "invisible"}>
        <Story />
      </div>

      {phase === "intro" && (
        <div
          ref={stage}
          className="fixed inset-0 z-[110] overflow-hidden"
          style={{ background: "radial-gradient(ellipse at 50% 38%, #2b2b2b 0%, #111 55%, #050505 100%)" }}
        >
          <div className="glow pointer-events-none absolute left-1/2 top-[40%] h-[60vh] w-[70vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-mark/10 blur-3xl" />

          <div className="camera absolute inset-0" style={{ perspective: "2200px" }}>
            {/* lid */}
            <div
              className="lid bezel absolute rounded-t-[18px] border border-white/10 bg-[#141414] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]"
              style={{
                left: (vp.w - sw) / 2 - bezel,
                top: lidTop,
                width: sw + bezel * 2,
                height: sh + bezel * 2,
                transformOrigin: "50% 100%",
                transformStyle: "preserve-3d",
              }}
            >
              <span className="absolute left-1/2 top-[5px] h-[5px] w-[5px] -translate-x-1/2 rounded-full bg-white/20" />
              <div className="absolute overflow-hidden bg-black" style={{ left: bezel, top: bezel, width: sw, height: sh }}>
                <div
                  className="relative overflow-hidden bg-paper"
                  style={{ width: vp.w, height: vp.h, transform: `scale(${SCALE})`, transformOrigin: "0 0" }}
                >
                  <HomeNav fixed={false} />
                  <StoryHero preview />
                </div>
                <div className="screen-off absolute inset-0 bg-black" />
                <div className="boot-line absolute left-[20%] right-[20%] top-1/2 h-[2px] origin-center bg-mark" />
              </div>
            </div>

            {/* base */}
            <div
              className="base absolute"
              style={{ left: (vp.w - (sw + bezel * 2) * 1.14) / 2, top: lidTop + sh + bezel * 2 - 1, width: (sw + bezel * 2) * 1.14 }}
            >
              <div
                className="h-[18px] w-full"
                style={{
                  clipPath: "polygon(2.5% 0, 97.5% 0, 100% 100%, 0 100%)",
                  background: "linear-gradient(#cfcfcf, #8c8c8c 70%, #5d5d5d)",
                }}
              />
              <div className="mx-auto h-[5px] w-[16%] rounded-b-md bg-[#3d3d3d]" />
              <div className="mx-auto mt-6 h-6 w-[80%] rounded-[50%] bg-black/60 blur-xl" />
            </div>
          </div>

          <div className="caption absolute inset-x-0 bottom-8 flex items-center justify-between px-8">
            <p className="ident !text-paper/50">Navina Ganapathy Amuthan</p>
            <button onClick={finish} className="text-small font-semibold text-paper/60 underline-grow hover:text-paper">
              Skip intro
            </button>
          </div>
        </div>
      )}
    </>
  );
}
