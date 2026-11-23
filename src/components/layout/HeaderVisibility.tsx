"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import styles from "./Header.module.css";
import { heroIntroEvents, heroIntroMoveDelay } from "@/lib/hero-intro";

export default function HeaderVisibility({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let animation: Animation | undefined;
    const finish = () => {
      animation?.cancel();
      animation = undefined;
      root.style.visibility = "visible";
    };
    const prepare = () => {
      finish();
      if (!motion.matches) root.style.visibility = "hidden";
    };
    const start = () => {
      finish();
      if (motion.matches || typeof root.animate !== "function") return;
      // Use the hero's actual start time, including when this boundary hydrates later.
      const startedAt = Number(document.getElementById("studio-hero")?.dataset.introStartedAt);
      const elapsed = Number.isFinite(startedAt) ? performance.now() - startedAt : 0;
      const delay = Math.max(0, heroIntroMoveDelay - elapsed);
      const current = root.animate([
        { opacity: 0, translate: "0 -10px" },
        { opacity: 1, translate: "none" },
      ], { delay, duration: 220, easing: "ease-out", fill: "both" });
      animation = current;
      void current.finished.then(() => { if (animation === current) finish(); }, () => {});
    };
    const onMotionChange = () => { if (motion.matches) finish(); };
    window.addEventListener(heroIntroEvents.prepare, prepare);
    window.addEventListener(heroIntroEvents.start, start);
    window.addEventListener(heroIntroEvents.complete, finish);
    const hero = document.getElementById("studio-hero");
    let introPlayed = false;
    try { introPlayed = sessionStorage.getItem("hydrogen-hero-intro-played") === "1"; } catch { /* Storage can be unavailable. */ }
    if (hero?.dataset.introState === "playing") start();
    else if (location.pathname === "/" && !introPlayed && !location.hash && scrollY <= 100 && hero?.dataset.introState !== "complete") prepare();
    else finish();
    root.addEventListener("focusin", finish);
    motion.addEventListener("change", onMotionChange);
    return () => {
      finish();
      window.removeEventListener(heroIntroEvents.prepare, prepare);
      window.removeEventListener(heroIntroEvents.start, start);
      window.removeEventListener(heroIntroEvents.complete, finish);
      root.removeEventListener("focusin", finish);
      motion.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <header ref={rootRef} className={styles.header} data-header-glass="header">
      <noscript><style>{`.${styles.header}{visibility:visible!important}`}</style></noscript>
      <div key={pathname} className={styles.inner}>{children}</div>
    </header>
  );
}
