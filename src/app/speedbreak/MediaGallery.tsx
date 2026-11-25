"use client";

import Image from "next/image";
import { useState } from "react";
import { galleryImages } from "./content";
import styles from "./Speedbreak.module.css";

function Chevron({ previous = false }: { previous?: boolean }) {
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d={previous ? "m14 6-6 6 6 6" : "m10 6 6 6-6 6"} /></svg>;
}

export default function MediaGallery() {
  const [selected, setSelected] = useState(0);
  const current = galleryImages[selected];
  const select = (index: number) => setSelected((index + galleryImages.length) % galleryImages.length);
  return (
    <div className={styles.gallery} role="region" aria-roledescription="carousel" aria-label="Studio artwork gallery" onKeyDown={(event) => {
      if (event.altKey || event.metaKey || event.ctrlKey) return;
      if (event.key === "ArrowLeft") { event.preventDefault(); select(selected - 1); }
      if (event.key === "ArrowRight") { event.preventDefault(); select(selected + 1); }
    }}>
      <div className={styles.galleryStage}>
        {galleryImages.map((image, index) => (
          <div key={image.src} className={styles.slide} aria-hidden={index !== selected} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${galleryImages.length}: ${image.title}`}>
            <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1440px) 1296px, (max-width: 600px) calc(100vw - 48px), 91vw" />
          </div>
        ))}
        <div className={styles.galleryShade} aria-hidden="true" />
        <span className={styles.galleryBadge}>Studio artwork · Layout preview</span>
        <div className={styles.galleryOverlay}>
          <div aria-live="polite" aria-atomic="true"><div className={styles.galleryCounter}>{String(selected + 1).padStart(2, "0")} / 03</div><p className={styles.galleryView}>{current.title}</p></div>
          <div className={styles.galleryButtons}>
            <button type="button" className={styles.round} onClick={() => select(selected - 1)} aria-label="Previous image"><Chevron previous /></button>
            <button type="button" className={styles.round} onClick={() => select(selected + 1)} aria-label="Next image"><Chevron /></button>
          </div>
        </div>
      </div>
      <div className={styles.filmstrip}>
        <div className={styles.thumbs} aria-label="Select gallery image">
          {galleryImages.map((image, index) => (
            <button key={image.src} type="button" className={styles.thumb} onClick={() => select(index)} aria-label={`Show ${image.title.toLowerCase().replace(/\.$/, "")}`} aria-pressed={index === selected}>
              <Image src={image.src} alt="" fill sizes="(max-width: 600px) 27vw, 96px" />
            </button>
          ))}
        </div>
        <p className={styles.galleryCredit}>Existing Hydrogen Studios artwork.<br />Not Speedbreak gameplay captures.</p>
      </div>
    </div>
  );
}
