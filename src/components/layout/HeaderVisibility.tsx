"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import styles from "./Header.module.css";

export default function HeaderVisibility({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const home = pathname === "/";
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    let threshold = Infinity;
    let frame = 0;
    let visible = !home;
    let active = true;

    function reconcile() {
      if (!header) return;
      const next = !home || window.scrollY > threshold;
      if (!next && header.contains(document.activeElement)) {
        document.getElementById("hero-title")?.focus({ preventScroll: true });
      }
      if (visible && !next) header.dispatchEvent(new Event("studio:header-hidden"));
      visible = next;
      header.dataset.visible = String(next);
      header.inert = !next;
      header.setAttribute("aria-hidden", String(!next));
    }

    function measure() {
      if (!active) return;
      const hero = document.getElementById("studio-hero");
      if (hero) {
        const bounds = hero.getBoundingClientRect();
        threshold = window.scrollY + bounds.top + bounds.height / 2;
      }
      reconcile();
    }

    function onScroll() {
      if (frame) return;
      frame = requestAnimationFrame(() => { frame = 0; reconcile(); });
    }

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    const hero = document.getElementById("studio-hero");
    if (hero) observer.observe(hero);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("pageshow", measure);
    window.addEventListener("hashchange", measure);
    document.fonts.ready.then(() => { if (header.isConnected) measure(); });
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      window.removeEventListener("pageshow", measure);
      window.removeEventListener("hashchange", measure);
    };
  }, [home, pathname]);

  return (
    <header ref={headerRef} className={styles.header} data-visible={!home} inert={home} aria-hidden={home}>
      <div key={pathname} className={styles.inner}>{children}</div>
    </header>
  );
}
