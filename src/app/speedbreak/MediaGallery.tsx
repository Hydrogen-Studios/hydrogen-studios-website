"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { galleryImages } from "./content";
import PlaybackIcon from "./PlaybackIcon";
import useReducedMotion from "./useReducedMotion";
import styles from "./Speedbreak.module.css";

function Chevron({ previous = false }: { previous?: boolean }) {
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d={previous ? "m14 6-6 6 6 6" : "m10 6 6 6-6 6"} /></svg>;
}

export default function MediaGallery() {
  const [selected, setSelected] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const gallery = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const running = autoplay && !reducedMotion && !hovered && !focused && visible && tabVisible;
  const current = galleryImages[selected];
  const select = (index: number) => {
    setAutoplay(false);
    setSelected((index + galleryImages.length) % galleryImages.length);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.15 });
    if (gallery.current) observer.observe(gallery.current);
    const onVisibilityChange = () => setTabVisible(!document.hidden);
    onVisibilityChange();
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setSelected((index) => (index + 1) % galleryImages.length), 6000);
    return () => window.clearInterval(timer);
  }, [running]);

  return (
    <div ref={gallery} className={styles.gallery} role="region" aria-roledescription="carousel" aria-label="Studio artwork gallery" onPointerEnter={(event) => {
      if (event.pointerType === "mouse") setHovered(true);
    }} onPointerLeave={(event) => {
      if (event.pointerType === "mouse") setHovered(false);
    }} onFocusCapture={() => setFocused(true)} onBlurCapture={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
    }} onKeyDown={(event) => {
      if (event.altKey || event.metaKey || event.ctrlKey) return;
      if (event.key === "ArrowLeft") { event.preventDefault(); select(selected - 1); }
      if (event.key === "ArrowRight") { event.preventDefault(); select(selected + 1); }
    }}>
      <div className={styles.galleryStage}>
        {galleryImages.map((image, index) => (
          <div key={image.src} className={styles.slide} aria-hidden={index !== selected} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${galleryImages.length}: ${image.title}`}>
            <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1760px) 1632px, (max-width: 600px) calc(100vw - 48px), 93vw" />
          </div>
        ))}
        <div className={styles.galleryShade} aria-hidden="true" />
        <span className={styles.galleryBadge}>Studio artwork</span>
        <div className={styles.galleryOverlay}>
          <div aria-live={autoplay && !reducedMotion ? "off" : "polite"} aria-atomic="true"><div className={styles.galleryCounter}>{String(selected + 1).padStart(2, "0")} / {String(galleryImages.length).padStart(2, "0")}</div><p className={styles.galleryView}>{current.title}</p></div>
          <div className={styles.galleryButtons}>
            <button type="button" className={styles.round} disabled={reducedMotion} onClick={() => { setAutoplay(!autoplay); setFocused(false); }} aria-label={reducedMotion ? "Slideshow disabled by your reduced motion preference" : autoplay ? "Pause slideshow" : "Play slideshow"} title={reducedMotion ? "Autoplay is off for reduced motion" : autoplay ? "Pause slideshow" : "Play slideshow"}><PlaybackIcon playing={autoplay && !reducedMotion} /></button>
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
        <p className={styles.galleryCredit}>Hydrogen Studios artwork.<br />Not Speedbreak gameplay.</p>
      </div>
    </div>
  );
}
