"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import SectionLink from "@/components/ui/SectionLink";
import SocialIcon from "@/components/ui/SocialIcon";
import { studioLinks } from "@/lib/studio-links";
import PlaybackIcon from "./PlaybackIcon";
import useReducedMotion from "./useReducedMotion";
import styles from "./Speedbreak.module.css";

export default function LandingFrame({ hero, children }: { hero: ReactNode; children: ReactNode }) {
  const [effectsEnabled, setEffectsEnabled] = useState(true);
  const reducedMotion = useReducedMotion();
  const playing = effectsEnabled && !reducedMotion;
  return (
    <div className={`${styles.page} ${playing ? styles.playing : ""}`}>
      <div className={styles.opening}>
        <div className={styles.nightScene} aria-hidden="true">
          <div className={styles.nightPlate}>
            <div className={`${styles.lightPair} ${styles.lightPairNear}`} />
            <div className={`${styles.lightPair} ${styles.lightPairStreet}`} />
            <div className={`${styles.lightPair} ${styles.lightPairDistant}`} />
          </div>
          <div className={styles.edgeLights}>
            <span data-edge="upper-left" />
            <span data-edge="lower-left" />
            <span data-edge="upper-right" />
            <span data-edge="mid-right" />
            <span data-edge="bottom" />
          </div>
        </div>
        <header className={styles.nav} aria-label="Speedbreak header">
          <div className={styles.brand} data-reveal data-reveal-delay={0}>
            <SectionLink href="#speedbreak-intro" aria-label="Speedbreak introduction">
              <Image className={styles.logo} src="/logos/speedbreak.svg" alt="Speedbreak" width={1028} height={274} sizes="(max-width: 600px) 120px, 148px" preload />
            </SectionLink>
            <Link href="/" className={styles.attribution}>An original game by<br />Hydrogen Studios<span className={styles.attributionArrow} aria-hidden="true">↗</span></Link>
          </div>
          <div className={styles.navGroup}>
            <nav className={styles.navLinks} aria-label="Speedbreak navigation">
              {[["Overview", "#the-game"], ["World", "#blackwater"], ["Media", "#speedbreak-media"], ["Progress", "#development"], ["FAQ", "#speedbreak-faq"]].map(([label, href], index) => <SectionLink key={href} href={href} data-reveal-delay={(index + 1) * 80}>{label}</SectionLink>)}
            </nav>
            <div className={styles.headerSocials} role="group" aria-label="Studio social accounts" data-reveal data-reveal-delay={480}>
              {(["discord", "youtube", "instagram"] as const).map((name) => (
                <a key={name} href={studioLinks[`${name}Speedbreak`]} target="_blank" rel="noopener noreferrer" aria-label={`Hydrogen Studios on ${name === "youtube" ? "YouTube" : name === "discord" ? "Discord" : "Instagram"}`}>
                  <SocialIcon name={name} />
                </a>
              ))}
            </div>
          </div>
        </header>
        <section className={`${styles.hero} ${styles.wrap}`} id="speedbreak-intro" aria-label="Speedbreak introduction">
          {hero}
          <button type="button" className={styles.motion} aria-pressed={playing} aria-label={reducedMotion ? "Effects disabled by your reduced motion preference" : playing ? "Pause effects" : "Play effects"} disabled={reducedMotion} onClick={() => setEffectsEnabled(!effectsEnabled)}>
            <PlaybackIcon playing={playing} /><span>{reducedMotion ? "Motion off" : playing ? "Pause effects" : "Play effects"}</span>
          </button>
        </section>
      </div>
      {children}
    </div>
  );
}
