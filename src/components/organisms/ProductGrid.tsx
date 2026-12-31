"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Icon } from "../atoms/Icon";
import styles from "./organisms.module.css";

/** 3 parfums par ligne ; sur mobile, défilement horizontal automatique. */
export function ProductGrid({ children }: { children: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedUntil = useRef(0);

  const move = (direction: number) => {
    const track = trackRef.current;
    if (!track) return;
    const atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 4;
    if (direction > 0 && atEnd) track.scrollTo({ left: 0, behavior: "smooth" });
    else track.scrollBy({ left: direction * track.clientWidth * 0.82, behavior: "smooth" });
  };

  const pause = () => { pausedUntil.current = Date.now() + 8000; };

  useEffect(() => {
    const timer = window.setInterval(() => {
      const mobile = window.matchMedia("(max-width: 700px)").matches;
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (mobile && !calm && Date.now() > pausedUntil.current) move(1);
    }, 3200);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      <div className={styles.track} ref={trackRef} onTouchStart={pause} onPointerDown={pause} onFocus={pause}>
        {children}
      </div>
      <div className={styles.controls}>
        <button type="button" aria-label="Parfum précédent" onClick={() => { pause(); move(-1); }}><Icon name="arrow" /></button>
        <button type="button" aria-label="Parfum suivant" onClick={() => { pause(); move(1); }}><Icon name="arrow" /></button>
      </div>
    </>
  );
}
