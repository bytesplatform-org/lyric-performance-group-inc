"use client";

import { useRef } from "react";
import { gsap, useGSAP, MQ } from "./gsap";

const INTERACTIVE = 'a[href], button, [role="button"], input, select, textarea, label, summary';
const FINE = "(hover: hover) and (pointer: fine)";

/**
 * Pointer layer for mouse and trackpad users: a paper circle that inverts what
 * it passes over and shrinks on links, plus magnetic pull on every element
 * marked `data-magnet`. Touch screens and reduced motion get the normal cursor.
 */
export function Pointer() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(`${FINE} and ${MQ.motion}`, () => {
      const dot = ref.current;
      if (!dot) return;
      const xTo = gsap.quickTo(dot, "x", { duration: 0.45, ease: "power3.out" });
      const yTo = gsap.quickTo(dot, "y", { duration: 0.45, ease: "power3.out" });
      let shown = false;
      let hovering = false;

      // Magnets are looked up once per hover target, not on every move.
      type Magnet = { el: HTMLElement; x: gsap.QuickToFunc; y: gsap.QuickToFunc };
      const magnets = new WeakMap<HTMLElement, Magnet>();
      let active: Magnet | null = null;
      const magnet = (el: HTMLElement) => {
        let m = magnets.get(el);
        if (!m) {
          m = {
            el,
            x: gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.5)" }),
            y: gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.5)" }),
          };
          magnets.set(el, m);
        }
        return m;
      };
      const release = () => {
        active?.x(0);
        active?.y(0);
        active = null;
      };

      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
        if (!shown) {
          gsap.set(dot, { x: e.clientX, y: e.clientY });
          gsap.to(dot, { autoAlpha: 1, duration: 0.3 });
          shown = true;
        }
        xTo(e.clientX);
        yTo(e.clientY);

        const target = e.target instanceof Element ? e.target : null;
        const over = !!target?.closest(INTERACTIVE);
        if (over !== hovering) {
          hovering = over;
          gsap.to(dot, { scale: over ? 2.2 : 1, duration: 0.35, overwrite: "auto" });
        }

        const el = target?.closest<HTMLElement>("[data-magnet]");
        if (!el) return release();
        const m = magnet(el);
        if (active && active !== m) release();
        active = m;
        // Measure without the pull already applied, so it doesn't run away.
        const box = el.getBoundingClientRect();
        const dx = e.clientX - (box.left + box.width / 2 - (Number(gsap.getProperty(el, "x")) || 0));
        const dy = e.clientY - (box.top + box.height / 2 - (Number(gsap.getProperty(el, "y")) || 0));
        m.x(dx * 0.3);
        m.y(dy * 0.4);
      };
      const onLeave = () => {
        shown = false;
        release();
        gsap.to(dot, { autoAlpha: 0, duration: 0.3 });
      };

      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
      return () => {
        window.removeEventListener("pointermove", onMove);
        document.documentElement.removeEventListener("pointerleave", onLeave);
      };
    });
  });

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none invisible fixed top-0 left-0 z-[110] -mt-3 -ml-3 size-6 rounded-full bg-paper opacity-0 mix-blend-difference"
    />
  );
}
