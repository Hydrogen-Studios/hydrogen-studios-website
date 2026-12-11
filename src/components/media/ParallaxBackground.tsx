"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./ParallaxBackground.module.css";

type Props = {
  src: string;
  /** Viewport scroll speed: 0 is stationary, 0.5 is half speed, 1 scrolls normally. */
  speed?: number;
  position?: string;
  overlay?: string;
  vignette?: boolean;
  /** Edge darkness from 0 to 1. */
  vignetteStrength?: number;
  /** Horizontal and vertical radii of the radial gradient. */
  vignetteSize?: string;
  sizes?: string;
  quality?: 75 | 90;
  revealOnLoad?: boolean;
};

/** Place inside a positioned, isolated section. This is a decorative background. */
export default function ParallaxBackground({
  src,
  speed = 0.5,
  position = "center",
  overlay = "linear-gradient(90deg, rgb(0  0  0 / .5), rgb(9 12 18 / .1))",
  sizes,
  quality = 90,
  vignette = true,
  vignetteStrength = 1,
  vignetteSize = "60% 85%",
  revealOnLoad = false,
}: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const aspectRatioRef = useRef(0);
  const measureImageRef = useRef<(() => void) | null>(null);
  const [coverSizes, setCoverSizes] = useState("100vw");
  const [loaded, setLoaded] = useState(false);
  const factor = 1 - Math.min(1, Math.max(0, Number.isFinite(speed) ? speed : 0.5));

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (motion.matches || factor === 0) return;
      const bounds = root.getBoundingClientRect();
      // Only cover the visible intersection with the viewport, not offscreen edges.
      // Tall sections need no enlargement; shorter ones need just this travel margin.
      const overscan = Math.max(0, innerHeight - bounds.height) * factor / 2 + 2;
      const offset = (innerHeight / 2 - bounds.top - bounds.height / 2) * factor;
      root.style.setProperty("--parallax-overscan", `${overscan}px`);
      root.style.setProperty("--parallax-offset", `${offset}px`);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const sync = () => {
      window.removeEventListener("scroll", schedule);
      const moving = visible && !motion.matches && factor !== 0;
      root.classList.toggle(styles.moving, moving);
      if (motion.matches || factor === 0) {
        cancelAnimationFrame(frame);
        frame = 0;
        root.style.removeProperty("--parallax-overscan");
        root.style.removeProperty("--parallax-offset");
      } else {
        update();
        if (moving) window.addEventListener("scroll", schedule, { passive: true });
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const resize = new ResizeObserver(schedule);
    observer.observe(root);
    resize.observe(root);
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", sync);
    sync();
    return () => {
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", sync);
      root.classList.remove(styles.moving);
      root.style.removeProperty("--parallax-overscan");
      root.style.removeProperty("--parallax-offset");
    };
  }, [factor]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || sizes) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const measure = () => {
      const image = root.querySelector("img");
      if (image?.naturalWidth && image.naturalHeight) {
        aspectRatioRef.current = image.naturalWidth / image.naturalHeight;
      }
      if (!aspectRatioRef.current) return;
      const bounds = root.getBoundingClientRect();
      const margin = motion.matches || factor === 0 ? 0 : Math.max(0, innerHeight - bounds.height) * factor / 2 + 2;
      // object-fit: cover can render a wide image much wider than its mobile box.
      // Give the browser that actual width so srcset can also account for display DPR.
      const width = Math.ceil(Math.max(bounds.width, (bounds.height + 2 * margin) * aspectRatioRef.current));
      setCoverSizes(`${width}px`);
    };
    measureImageRef.current = measure;
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    window.addEventListener("resize", measure);
    motion.addEventListener("change", measure);
    return () => {
      observer.disconnect();
      measureImageRef.current = null;
      window.removeEventListener("resize", measure);
      motion.removeEventListener("change", measure);
    };
  }, [factor, sizes, src]);

  return (
    <div ref={rootRef} className={styles.background} aria-hidden="true">
      <div className={styles.image}>
        <Image src={src} alt="" fill sizes={sizes ?? coverSizes} quality={quality} className={revealOnLoad ? (loaded ? styles.revealed : styles.awaitingImage) : undefined} onLoad={() => { measureImageRef.current?.(); setLoaded(true); }} onError={() => setLoaded(true)} style={{ objectPosition: position }} />
      </div>
      {revealOnLoad && <noscript><style>{`.${styles.awaitingImage}{opacity:1!important}`}</style></noscript>}
      {overlay && <div className={styles.overlay} style={{ background: overlay }} />}
      {vignette && (
        <div className={styles.vignette} style={{
          opacity: Math.min(1, Math.max(0, vignetteStrength)),
          "--vignette-size": vignetteSize,
        } as CSSProperties} />
      )}
    </div>
  );
}
