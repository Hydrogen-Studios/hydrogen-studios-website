"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import styles from "./DemoPlayer.module.css";

export default function DemoPlayer({ className = "" }: { className?: string }) {
  const [playing, setPlaying] = useState(false);
  const frameRef = useRef<HTMLIFrameElement>(null);
  return (
    <figure className={`w-full ${className}`}>
      <div className="relative aspect-video w-full overflow-hidden rounded-[var(--radius-header)] bg-[#020408]">
        {playing ? (
          <iframe className="h-full w-full border-0" ref={frameRef} onLoad={() => frameRef.current?.focus()} src="https://www.youtube-nocookie.com/embed/PBEExWfyjtg?autoplay=1&rel=0" title="DynaCam demonstration" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
        ) : (
          <button type="button" className={`${styles.launch} group relative block h-full w-full overflow-hidden rounded-none border-0 bg-[#03060b] p-0`} onClick={() => setPlaying(true)} aria-label="Play the DynaCam demonstration">
            <Image src="/media/dynacam-demo.jpg" alt="" width={1280} height={720} sizes="(max-width: 1099px) 100vw, (max-width: 1680px) 50vw, 720px" className="block h-full w-full object-cover transition-transform duration-[600ms] group-hover:scale-[1.008]" />
            <span className={`${styles.overlay} absolute inset-0 flex flex-col items-center justify-center gap-[15px]`}>
              <span className={`${styles.play} grid size-[58px] place-items-center rounded-full tablet:size-[72px]`} aria-hidden="true">
                <svg className="size-12 translate-x-px" viewBox="0 0 24 24">
                  <path d="M8 4.5v15l12-7.5Z" fill="currentColor" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
                </svg>
              </span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="flex flex-col justify-between gap-[5px] pt-3 text-xs text-caption tablet:flex-row tablet:gap-6">
        <span>DynaCam demonstration</span>
        <a className="py-1 text-project-text underline underline-offset-4 hover:text-white hover:decoration-2 tablet:py-0" href="https://youtu.be/PBEExWfyjtg">Watch on YouTube</a>
      </figcaption>
    </figure>
  );
}
