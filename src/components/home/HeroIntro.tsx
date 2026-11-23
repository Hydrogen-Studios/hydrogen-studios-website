"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import styles from "./HeroIntro.module.css";
import { heroIntroEvents, heroIntroMoveDelay } from "@/lib/hero-intro";

const sessionKey = "hydrogen-hero-intro-played";

export default function HeroIntro({ children, className }: { children: ReactNode; className: string }) {
  const rootRef = useRef<HTMLElement>(null);
  const replayRef = useRef<(() => void) | null>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const logo = root.querySelector<HTMLElement>("[data-intro-logo]");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (!logo || typeof logo.animate !== "function") {
      root.dataset.introState = "complete";
      window.dispatchEvent(new Event(heroIntroEvents.complete));
      root.removeAttribute("data-reveal-skip");
      return () => { root.setAttribute("data-reveal-skip", ""); };
    }

    let active = true;
    let playing = false;
    let generation = 0;
    let measuredWidth = innerWidth;
    let frame = 0;
    const animations: Animation[] = [];
    const cancel = () => {
      cancelAnimationFrame(frame);
      animations.splice(0).forEach((animation) => animation.cancel());
    };
    const finish = () => {
      if (!playing) return;
      playing = false;
      generation++;
      cancel();
      root.dataset.introState = "complete";
      delete root.dataset.introStartedAt;
      window.dispatchEvent(new Event(heroIntroEvents.complete));
      // An interrupted setup must not consume the automatic session intro.
      try { sessionStorage.setItem(sessionKey, "1"); } catch { /* Storage can be unavailable. */ }
    };
    const start = (run: number) => {
      if (!active || !playing || run !== generation) return;
      measuredWidth = innerWidth;
      const bounds = logo.getBoundingClientRect();
      const dx = innerWidth / 2 - (bounds.left + bounds.width / 2);
      const dy = innerHeight / 2 - (bounds.top + bounds.height / 2);
      const move = logo.animate([
        { translate: `${dx}px ${dy}px` },
        { translate: "none" },
      ], { delay: heroIntroMoveDelay, duration: 700, easing: "cubic-bezier(.65, 0, .25, 1)", fill: "both" });
      animations.push(move);
      root.querySelectorAll<HTMLElement>("[data-intro-support]").forEach((element, index) => {
        animations.push(element.animate([
          { opacity: 0, translate: "0 -8px" },
          { opacity: 1, translate: "none" },
        ], { delay: heroIntroMoveDelay + Math.min(index * 55, 220), duration: 450, easing: "ease-out", fill: "both" }));
      });
      root.dataset.introState = "playing";
      root.dataset.introStartedAt = String(performance.now());
      window.dispatchEvent(new Event(heroIntroEvents.start));
      void move.finished.then(() => { if (active && run === generation) finish(); }, () => {});
    };
    const play = () => {
      cancel();
      if (motion.matches) {
        root.dataset.introState = "complete";
        window.dispatchEvent(new Event(heroIntroEvents.complete));
        return;
      }
      playing = true;
      const run = ++generation;
      root.dataset.introState = "pending";
      delete root.dataset.introStartedAt;
      window.dispatchEvent(new Event(heroIntroEvents.prepare));
      root.setAttribute("data-reveal-skip", "");
      root.dispatchEvent(new Event("reveal:takeover", { bubbles: true }));
      // Let fonts, instant scrolling, and mobile viewport changes settle before measuring.
      void document.fonts.ready.then(() => {
        if (!active || run !== generation) return;
        frame = requestAnimationFrame(() => {
          frame = requestAnimationFrame(() => start(run));
        });
      });
    };
    replayRef.current = play;
    const onMotionChange = () => { if (motion.matches) finish(); };
    const onResize = () => {
      // Mobile address-bar height changes are not a request to cancel playback.
      if (root.dataset.introState === "playing" && Math.abs(innerWidth - measuredWidth) > 1) finish();
    };
    const onFocus = (event: FocusEvent) => {
      if (event.target instanceof Element && !event.target.closest("[data-intro-replay]")) finish();
    };
    const onKey = (event: KeyboardEvent) => {
      if (["Escape", "PageDown", "PageUp", "ArrowDown", "ArrowUp", "End", "Home"].includes(event.key)) finish();
    };
    let played = false;
    try { played = sessionStorage.getItem(sessionKey) === "1"; } catch { /* Storage can be unavailable. */ }
    if (played || motion.matches || location.hash || scrollY > 100) {
      root.dataset.introState = "complete";
      window.dispatchEvent(new Event(heroIntroEvents.complete));
      root.removeAttribute("data-reveal-skip");
    } else {
      play();
    }
    root.addEventListener("focusin", onFocus);
    window.addEventListener("resize", onResize);
    // Only user input ends an intro; its own scroll-to-top must not cancel replay.
    window.addEventListener("wheel", finish, { passive: true });
    window.addEventListener("touchmove", finish, { passive: true });
    window.addEventListener("keydown", onKey);
    motion.addEventListener("change", onMotionChange);
    return () => {
      active = false;
      generation++;
      cancel();
      replayRef.current = null;
      root.dataset.introState = "pending";
      delete root.dataset.introStartedAt;
      window.dispatchEvent(new Event(heroIntroEvents.complete));
      root.setAttribute("data-reveal-skip", "");
      root.removeEventListener("focusin", onFocus);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("wheel", finish);
      window.removeEventListener("touchmove", finish);
      window.removeEventListener("keydown", onKey);
      motion.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <section ref={rootRef} id="studio-hero" className={`${styles.stage} ${className}`} data-intro-state="pending" data-reveal-skip aria-labelledby="hero-title">
      <noscript><style>{`.${styles.stage} [data-intro-logo],.${styles.stage} [data-intro-support]{visibility:visible!important}`}</style></noscript>
      {children}
      <button
        type="button"
        data-intro-replay
        className={`${styles.replay} font-body font-bold`}
        aria-label="Replay startup animation"
        title="Replay startup animation"
        onClick={() => {
          rootRef.current?.scrollIntoView({ behavior: "instant", block: "start" });
          replayRef.current?.();
        }}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 10a8 8 0 1 1 1.7 7.1M4 4v6h6" /></svg>
        Replay intro
      </button>
    </section>
  );
}
