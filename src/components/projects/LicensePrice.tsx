"use client";

import { useEffect, useState } from "react";
import type { CSSProperties, TransitionEvent } from "react";
import styles from "./LicensePrice.module.css";

export default function LicensePrice({ personalPrice, professionalPrice }: { personalPrice?: string; professionalPrice?: string }) {
  const [selection, setSelection] = useState<{ requested: boolean; displayed: boolean; phase: "idle" | "out" | "in" }>({ requested: false, displayed: false, phase: "idle" });
  const [icon, setIcon] = useState({ rotation: 0, clicked: false });
  const professional = selection.displayed;
  const license = professional ? "Professional" : "Personal";
  const nextLicense = professional ? "Personal" : "Professional";
  const price = professional ? professionalPrice : personalPrice;

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const settle = () => {
      if (motion.matches) setSelection(current => ({ ...current, displayed: current.requested, phase: "idle" }));
    };
    motion.addEventListener("change", settle);
    return () => motion.removeEventListener("change", settle);
  }, []);

  function toggle() {
    setIcon(current => ({ ...current, rotation: current.rotation - 180, clicked: true }));
    const immediate = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setSelection(current => {
      const requested = !current.requested;
      return { requested, displayed: immediate ? requested : current.displayed, phase: immediate ? "idle" : "out" };
    });
  }

  function finishFade(event: TransitionEvent<HTMLSpanElement>) {
    if (event.target !== event.currentTarget || event.propertyName !== "opacity") return;
    setSelection(current => current.phase === "out"
      ? { ...current, displayed: current.requested, phase: "in" }
      : { ...current, phase: "idle" });
  }

  return (
    <div data-reveal data-license={professional ? "professional" : "personal"} data-requested-license={selection.requested ? "professional" : "personal"} data-phase={selection.phase} className={`${styles.root} flex flex-col items-end`}>
      {/* Keep the control above the large price text's overlapping hit area. */}
      <button type="button" onClick={toggle} onPointerLeave={() => setIcon(current => ({ ...current, clicked: false }))} onBlur={() => setIcon(current => ({ ...current, clicked: false }))} data-icon-clicked={icon.clicked} aria-label={`${license} license. Switch to ${nextLicense} license.`} className="group relative z-10 inline-flex min-h-6 items-center gap-2 border-0 bg-transparent p-0 font-body text-sm font-light uppercase! [--font-tracking:var(--tracking-bold)]! leading-none! text-muted transition-colors duration-[var(--motion-fast)] ease-[ease] hover:text-white focus-visible:text-white pointer-coarse:min-h-11">
        <span className={styles.swap} aria-hidden="true">
          <span className={`${styles.licenseLabel} ${styles.personalLabel}`}>Personal</span>
          <span className={`${styles.licenseLabel} ${styles.professionalLabel}`}>Professional</span>
        </span>
        <svg style={{ "--icon-rotation": `${icon.rotation}deg` } as CSSProperties} className={`${styles.icon} size-[1em] shrink-0`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20 7a8 8 0 0 0-14-1L3 9m0-6v6h6M4 17a8 8 0 0 0 14 1l3-3m0 6v-6h-6" />
        </svg>
      </button>
      <p aria-live="polite" aria-atomic="true" className="mt-2 flex flex-col items-end gap-1">
        <span className="sr-only">{license} license: ${price ?? "XX"} USD</span>
        <span aria-hidden="true" className={`${styles.swap} font-heading text-[5.5rem] leading-none!`}>
          <span className={styles.value} onTransitionEnd={finishFade}>${price ?? "XX"}</span>
        </span>
        <span aria-hidden="true" className="text-sm leading-none text-muted [--font-tracking:var(--tracking-bold)]">USD</span>
      </p>
    </div>
  );
}
