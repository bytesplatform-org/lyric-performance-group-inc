"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, MQ } from "./gsap";

let lenisInstance: Lenis | null = null;

/** Freeze or release page scroll (the loader holds it until it lifts). */
export function setScrollLocked(locked: boolean) {
  if (lenisInstance) {
    if (locked) lenisInstance.stop();
    else lenisInstance.start();
  }
  document.documentElement.style.overflow = locked ? "hidden" : "";
}

/**
 * Lenis smooth scrolling on gsap's ticker, kept in step with ScrollTrigger.
 * Renders nothing and stays off under prefers-reduced-motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    const refresh = () => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    };

    // A reload always starts at the top: no restored position, no leftover
    // #section in the address, and nothing remembered by ScrollTrigger.
    history.scrollRestoration = "manual";
    ScrollTrigger.clearScrollMemory("manual");
    if (window.location.hash) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    window.scrollTo(0, 0);

    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;
    if (window.matchMedia(MQ.motion).matches) {
      lenis = new Lenis({ lerp: 0.1, anchors: true, autoRaf: false });
      lenisInstance = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    // Line breaks and heights move once fonts and images land.
    let cancelled = false;
    document.fonts?.ready.then(() => !cancelled && refresh());
    if (document.readyState === "complete") requestAnimationFrame(refresh);
    else window.addEventListener("load", refresh, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", refresh);
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      if (lenisInstance === lenis) lenisInstance = null;
    };
  }, []);

  return null;
}
