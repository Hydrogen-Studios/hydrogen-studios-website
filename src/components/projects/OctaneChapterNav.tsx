"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./OctanePage.module.css";

function centerLink(container: HTMLElement, link: HTMLElement) {
  if (container.scrollWidth <= container.clientWidth) return;
  const left = link.getBoundingClientRect().left - container.getBoundingClientRect().left + container.scrollLeft;
  container.scrollTo({
    left: left - (container.clientWidth - link.offsetWidth) / 2,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
  });
}

export default function OctaneChapterNav({ chapters }: { chapters: readonly (readonly [string, string])[] }) {
  const nav = useRef<HTMLElement>(null);
  const selectedAnchor = useRef<string | null>(null);
  const selectionTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [current, setCurrent] = useState<string | null>(null);
  const [pastChapters, setPastChapters] = useState(false);
  const [edges, setEdges] = useState({ left: false, right: false });

  useEffect(() => {
    const container = nav.current;
    if (!container) return;
    const updateEdges = () => setEdges({
      left: container.scrollLeft > 1,
      right: container.scrollLeft + container.clientWidth < container.scrollWidth - 1,
    });
    const observer = new ResizeObserver(updateEdges);
    observer.observe(container);
    updateEdges();
    container.addEventListener("scroll", updateEdges, { passive: true });
    window.addEventListener("resize", updateEdges);
    return () => {
      observer.disconnect();
      container.removeEventListener("scroll", updateEdges);
      window.removeEventListener("resize", updateEdges);
    };
  }, []);

  useEffect(() => {
    const sections = chapters.map(([, anchor]) => document.getElementById(`octane-${anchor}`)).filter((section): section is HTMLElement => section !== null);
    let frame = 0;
    const update = () => {
      frame = 0;
      const threshold = (nav.current?.getBoundingClientRect().bottom ?? 0) + 24;
      const lastSection = sections.at(-1);
      setPastChapters(Boolean(lastSection && lastSection.getBoundingClientRect().bottom <= threshold));
      let active: string | null = null;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= threshold) active = section.id.slice("octane-".length);
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) active = sections.at(-1)?.id.slice("octane-".length) ?? active;
      setCurrent(active);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const finishSelection = () => { selectedAnchor.current = null; };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("scrollend", finishSelection);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scrollend", finishSelection);
      if (selectionTimeout.current) clearTimeout(selectionTimeout.current);
      cancelAnimationFrame(frame);
    };
  }, [chapters]);

  useEffect(() => {
    const container = nav.current;
    if (selectedAnchor.current) {
      if (selectedAnchor.current === current) selectedAnchor.current = null;
      return;
    }
    const link = container?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!container || !link) return;
    centerLink(container, link);
  }, [current]);

  function centerSelection(link: HTMLAnchorElement, anchor: string) {
    const container = nav.current;
    if (!container || container.scrollWidth <= container.clientWidth) return;
    selectedAnchor.current = current === anchor ? null : anchor;
    if (selectionTimeout.current) clearTimeout(selectionTimeout.current);
    selectionTimeout.current = setTimeout(() => { selectedAnchor.current = null; }, 2000);
    centerLink(container, link);
  }

  return (
    <div className={`${styles.chapterNavWrap} ${pastChapters ? styles.chapterNavHidden : ""}`} inert={pastChapters}>
      <nav ref={nav} className={styles.chapterNav} aria-label="OCTANE chapters">
        {chapters.map(([label, anchor]) => (
          <a href={`#octane-${anchor}`} key={anchor} aria-current={current === anchor ? "location" : undefined} onClick={(event) => centerSelection(event.currentTarget, anchor)}><span className={styles.chapterLabel}>{label}</span></a>
        ))}
      </nav>
      <span aria-hidden="true" className={`${styles.navEdge} ${styles.navEdgeLeft} ${edges.left ? styles.navEdgeVisible : ""}`}><svg viewBox="0 0 12 12"><path d="M8 2 4 6l4 4" /></svg></span>
      <span aria-hidden="true" className={`${styles.navEdge} ${styles.navEdgeRight} ${edges.right ? styles.navEdgeVisible : ""}`}><svg viewBox="0 0 12 12"><path d="m4 2 4 4-4 4" /></svg></span>
    </div>
  );
}
