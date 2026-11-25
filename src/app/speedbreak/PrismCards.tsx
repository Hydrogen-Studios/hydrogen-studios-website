"use client";

import { useState, type CSSProperties } from "react";
import { pillars } from "./content";
import styles from "./Speedbreak.module.css";

export default function PrismCards() {
  const [selected, setSelected] = useState<(typeof pillars)[number]["id"]>("drive");
  const active = pillars.find((pillar) => pillar.id === selected) ?? pillars[0];
  const variantClasses = { drive: "", build: styles.foldBuild, world: styles.foldWorld };
  const layout = { "--sb-fold-columns": active.columns, "--sb-fold-rows": active.rows } as CSSProperties;
  return (
    <div className={styles.foldGroup} aria-label="Explore the game pillars">
      <div className={styles.foldLabel}><span className={styles.kicker}>Your way into Blackwater</span><span>Choose a chapter</span></div>
      <div className={styles.foldDeck} style={layout}>
        {pillars.map((pillar) => (
          <button key={pillar.id} type="button" className={`${styles.fold} ${variantClasses[pillar.id]}`} aria-pressed={selected === pillar.id} aria-controls="speedbreak-pillar-description" onClick={() => setSelected(pillar.id)}>
            <span className={styles.kicker}>{pillar.label}</span><span className={styles.foldName}>{pillar.name}</span><span className={styles.foldTail}>{pillar.tail}</span>
          </button>
        ))}
      </div>
      <div className={styles.foldDetail} id="speedbreak-pillar-description" aria-live="polite" aria-atomic="true"><h2>{active.title}</h2><p>{active.description}</p><p className={styles.direction}>{active.status}</p></div>
    </div>
  );
}
