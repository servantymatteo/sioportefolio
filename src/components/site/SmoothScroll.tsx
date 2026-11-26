"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/*
  Défilement fluide Lenis (mêmes réglages que l'ancienne version) et fine barre
  de progression en haut de page. Désactivé si le système demande moins d'animations.
*/

let instance: Lenis | null = null;

/** Bloque ou rétablit le défilement de la page (menu mobile, fiche projet ouverte). */
export function lockScroll(locked: boolean) {
  document.documentElement.style.overflow = locked ? "hidden" : "";
  if (locked) instance?.stop();
  else instance?.start();
}

export function SmoothScroll() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    instance = new Lenis({
      duration: 1.25,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      autoRaf: true,
      anchors: { duration: 1.4 }, // le décalage de l'en-tête vient de scroll-padding-top (CSS)
      prevent: (node) => node.closest("dialog, #menu-mobile, .overflow-x-auto") !== null,
    });

    instance.on("scroll", (e: Lenis) => {
      if (bar.current) bar.current.style.transform = `scaleX(${e.progress})`;
    });

    return () => {
      instance?.destroy();
      instance = null;
    };
  }, []);

  return (
    <div
      ref={bar}
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left scale-x-0 bg-accent"
    />
  );
}
