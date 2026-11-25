"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useSyncExternalStore, type ReactNode } from "react";
import SectionLink from "@/components/ui/SectionLink";
import styles from "./Speedbreak.module.css";

const motionQuery = "(prefers-reduced-motion: reduce)";
function subscribeMotion(onChange: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
const getReducedMotion = () => window.matchMedia(motionQuery).matches;
const getServerReducedMotion = () => false;

export default function LandingFrame({ children }: { children: ReactNode }) {
  const [effectsEnabled, setEffectsEnabled] = useState(false);
  const reducedMotion = useSyncExternalStore(subscribeMotion, getReducedMotion, getServerReducedMotion);
  const playing = effectsEnabled && !reducedMotion;
  return (
    <div className={`${styles.page} ${playing ? styles.playing : ""}`} data-reveal-skip>
      <div className={styles.opening}>
        <header className={styles.nav} aria-label="Speedbreak header">
          <div className={styles.brand}>
            <SectionLink href="#speedbreak-intro" aria-label="Speedbreak introduction">
              <Image className={styles.logo} src="/logos/speedbreak.svg" alt="Speedbreak" width={1028} height={274} sizes="(max-width: 600px) 145px, 174px" preload />
            </SectionLink>
            <Link href="/" className={styles.attribution}><span>An original game by </span><strong>Hydrogen Studios</strong></Link>
          </div>
          <div className={styles.navGroup}>
            <nav className={styles.navLinks} aria-label="Speedbreak navigation">
              {[["The game", "#the-game"], ["Blackwater", "#blackwater"], ["Media", "#speedbreak-media"], ["Progress", "#development"]].map(([label, href]) => <SectionLink key={href} href={href}>{label}</SectionLink>)}
            </nav>
            <button type="button" className={styles.motion} aria-pressed={playing} aria-label={reducedMotion ? "Effects disabled by your reduced motion preference" : undefined} disabled={reducedMotion} onClick={() => setEffectsEnabled(!effectsEnabled)}>
              <i aria-hidden="true" /><span>{reducedMotion ? "Motion off" : playing ? "Pause effects" : "Play effects"}</span>
            </button>
          </div>
        </header>
      </div>
      {children}
    </div>
  );
}
