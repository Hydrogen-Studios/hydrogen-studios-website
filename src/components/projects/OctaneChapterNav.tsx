"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./OctanePage.module.css";

export default function OctaneChapterNav({ chapters }: { chapters: readonly (readonly [string, string])[] }) {
  const nav = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    const sections = chapters.map(([, anchor]) => document.getElementById(`octane-${anchor}`)).filter((section): section is HTMLElement => section !== null);
    let frame = 0;
    const update = () => {
      frame = 0;
      const threshold = (nav.current?.getBoundingClientRect().bottom ?? 0) + 24;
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
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [chapters]);

  useEffect(() => {
    const container = nav.current;
    const link = container?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!container || !link) return;
    const left = link.getBoundingClientRect().left - container.getBoundingClientRect().left + container.scrollLeft;
    if (left < container.scrollLeft || left + link.offsetWidth > container.scrollLeft + container.clientWidth) {
      container.scrollTo({ left: left - (container.clientWidth - link.offsetWidth) / 2, behavior: "instant" });
    }
  }, [current]);

  return (
    <nav ref={nav} className={styles.chapterNav} aria-label="OCTANE chapters">
      {chapters.map(([label, anchor]) => (
        <a href={`#octane-${anchor}`} key={anchor} aria-current={current === anchor ? "location" : undefined}>{label}</a>
      ))}
    </nav>
  );
}
