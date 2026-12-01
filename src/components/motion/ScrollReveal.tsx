"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import styles from "./ScrollReveal.module.css";

// Reveal content blocks together; nested text, icons, and list items follow their block.
const blocks = "h1, h2, h3, p, ul, ol, dl, figure, a, button, [data-reveal]";

export default function ScrollReveal({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const root = rootRef.current;
    if (!root) return;
    if (motion.matches || !("IntersectionObserver" in window) || typeof root.animate !== "function") {
      root.style.visibility = "visible";
      return () => { root.style.removeProperty("visibility"); };
    }

    const tracked = new Set<HTMLElement>();
    const pending = new Map<HTMLElement, Animation>();
    const running = new Map<HTMLElement, Animation>();
    const show = (element: HTMLElement, delay = 0, immediate = false) => {
      const waiting = pending.get(element);
      if (!waiting) return;
      pending.delete(element);
      observer.unobserve(element);
      if (!motion.matches && !immediate) {
        const animation = element.animate([
          { opacity: 0, translate: "0 -12px" },
          { opacity: 1, translate: "none" },
        ], { duration: 2000, delay, easing: "cubic-bezier(.22, 1, .36, 1)", fill: "both" });
        running.set(element, animation);
        void animation.finished.then(() => {
          animation.cancel();
          if (running.get(element) === animation) running.delete(element);
        }, () => { if (running.get(element) === animation) running.delete(element); });
      }
      waiting.cancel();
    };
    const observer = new IntersectionObserver((entries) => {
      entries.filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
        .forEach((entry, index) => {
          const element = entry.target as HTMLElement;
          const explicitDelay = Number.parseFloat(element.dataset.revealDelay ?? "");
          show(element, Number.isFinite(explicitDelay) ? Math.max(0, explicitDelay) : Math.min(index * 80, 320));
        });
    }, { threshold: 0, rootMargin: "0px 0px -24px 0px" });

    const register = () => {
      root.querySelectorAll<HTMLElement>(blocks).forEach((element) => {
        if (tracked.has(element) || element.matches(".sr-only") || element.closest("[hidden], [data-reveal-skip]") || element.parentElement?.closest(blocks)) return;
        tracked.add(element);
        if (motion.matches) return;
        // Web Animations leave React-owned attributes untouched during hydration.
        const waiting = element.animate([
          { opacity: 0, translate: "0 -12px" },
          { opacity: 0, translate: "0 -12px" },
        ], { duration: 1, fill: "both" });
        waiting.pause();
        pending.set(element, waiting);
        observer.observe(element);
      });
    };
    const revealFocused = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return;
      const target = event.target;
      pending.forEach((_, block) => {
        if (block.contains(target)) show(block, 0, true);
      });
    };
    const reduceMotion = () => {
      if (motion.matches) {
        pending.forEach((_, element) => show(element));
        running.forEach((animation) => animation.cancel());
      }
    };
    const handOver = (event: Event) => {
      const owner = event.target;
      if (!(owner instanceof Element)) return;
      pending.forEach((animation, element) => {
        if (!owner.contains(element)) return;
        animation.cancel();
        pending.delete(element);
        observer.unobserve(element);
      });
      running.forEach((animation, element) => {
        if (!owner.contains(element)) return;
        animation.cancel();
        running.delete(element);
      });
    };

    register();
    // CSS keeps fresh and cached markup hidden until every block is armed.
    root.style.visibility = "visible";
    // Only observe this page's streamed content, never cached sibling pages.
    const additions = new MutationObserver(register);
    additions.observe(root, { childList: true, subtree: true });
    root.addEventListener("focusin", revealFocused);
    root.addEventListener("reveal:takeover", handOver);
    motion.addEventListener("change", reduceMotion);
    return () => {
      // Retain the hidden CSS baseline while React preserves an inactive route.
      root.style.removeProperty("visibility");
      observer.disconnect();
      additions.disconnect();
      root.removeEventListener("focusin", revealFocused);
      root.removeEventListener("reveal:takeover", handOver);
      motion.removeEventListener("change", reduceMotion);
      pending.forEach((animation) => animation.cancel());
      running.forEach((animation) => animation.cancel());
    };
  }, []);

  return (
    <div ref={rootRef} className={styles.scope}>
      <noscript><style>{`.${styles.scope}{visibility:visible!important}`}</style></noscript>
      {children}
    </div>
  );
}
