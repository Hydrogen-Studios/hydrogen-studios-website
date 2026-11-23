"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import styles from "./Header.module.css";

const surfaces = ["header", "menu", "plugins"] as const;
type Surface = typeof surfaces[number];
type LensSize = { width: number; height: number; radius: number };

// Hire Digital's lens map, rebuilt at the surface's actual CSS pixel dimensions.
function displacementMap({ width, height, radius }: LensSize) {
  const bezel = Math.min(6, width / 4, height / 4);
  const innerRadius = Math.max(0, radius - bezel);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <defs>
      <linearGradient id="Y" x1="0" x2="0" y1="3%" y2="97%"><stop offset="0%" stop-color="#0F0"/><stop offset="100%" stop-color="#000"/></linearGradient>
      <linearGradient id="X" x1="2%" x2="98%" y1="0" y2="0"><stop offset="0%" stop-color="#F00"/><stop offset="100%" stop-color="#000"/></linearGradient>
    </defs>
    <rect width="${width}" height="${height}" fill="#808080"/>
    <g filter="blur(2px)">
      <rect width="${width}" height="${height}" fill="#000080"/>
      <rect width="${width}" height="${height}" fill="url(#Y)" style="mix-blend-mode:screen"/>
      <rect width="${width}" height="${height}" fill="url(#X)" style="mix-blend-mode:screen"/>
      <rect x="${bezel}" y="${bezel}" width="${width - bezel * 2}" height="${height - bezel * 2}" rx="${innerRadius}" ry="${innerRadius}" fill="#808080" filter="blur(${bezel}px)"/>
    </g>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export default function HeaderGlass() {
  const pathname = usePathname();
  const [sizes, setSizes] = useState<Record<Surface, LensSize>>({
    header: { width: 1440, height: 88, radius: 42 },
    menu: { width: 358, height: 272, radius: 42 },
    plugins: { width: 380, height: 176, radius: 42 },
  });

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      setSizes((previous) => {
        let next = previous;
        for (const { target } of entries) {
          if (!(target instanceof HTMLElement)) continue;
          const surface = surfaces.find((name) => name === target.dataset.headerGlass);
          const width = target.offsetWidth;
          const height = target.offsetHeight;
          // Closed menus have no box; measure them when they open.
          if (!surface || !width || !height) continue;
          const radius = Math.min(parseFloat(getComputedStyle(target).borderTopLeftRadius) || 0, width / 2, height / 2);
          const last = previous[surface];
          if (last.width === width && last.height === height && last.radius === radius) continue;
          if (next === previous) next = { ...previous };
          next[surface] = { width, height, radius };
        }
        return next;
      });
    });
    // The generator's SVG lens is Chromium-only; keep its frosted fallback elsewhere.
    const supportsLens = /Chrome|Chromium|Edg|OPR/.test(navigator.userAgent)
      && CSS.supports("backdrop-filter", 'url("#lg-header")');
    document.querySelectorAll<HTMLElement>("[data-header-glass]").forEach((surface) => {
      surface.dataset.glassLens = String(supportsLens);
      observer.observe(surface);
    });
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <svg width="0" height="0" className={styles.filterDefinitions} aria-hidden="true" focusable="false">
      <defs>
        {surfaces.map((surface) => {
          const size = sizes[surface];
          return (
            <filter key={surface} id={`lg-${surface}`} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
              <feImage x="0" y="0" width={size.width} height={size.height} href={displacementMap(size)} result="displacementMap" />
              {/* Bend all color channels together, avoiding three separate RGB passes. */}
              <feDisplacementMap in="SourceGraphic" in2="displacementMap" scale="202" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          );
        })}
      </defs>
    </svg>
  );
}
