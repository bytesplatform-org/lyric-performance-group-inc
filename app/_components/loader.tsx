"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, MQ } from "./gsap";
import { playIntro } from "./intro";
import { setScrollLocked } from "./smooth-scroll";

/**
 * Opening: the firm's name over a hairline that fills once, then the name
 * slips away and the panel lifts off the hero.
 */
export function Loader() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const done = () => {
        el.style.display = "none";
        setScrollLocked(false);
        ScrollTrigger.refresh();
      };

      if (window.matchMedia(MQ.reduce).matches) {
        const tl = gsap.timeline({ onComplete: done });
        tl.set(el, { autoAlpha: 0 }).addLabel("reveal", 0);
        playIntro(tl);
        return;
      }

      const lock = requestAnimationFrame(() => setScrollLocked(true));
      const lines = el.querySelectorAll("[data-line]");

      gsap
        .timeline({
          onComplete: () => {
            const tl = gsap.timeline({ onComplete: done });
            tl.to(lines, {
              yPercent: -110,
              duration: 0.6,
              ease: "power3.in",
              stagger: 0.06,
            })
              .to(
                el.querySelector("[data-track]"),
                { autoAlpha: 0, duration: 0.3 },
                0,
              )
              .to(
                el,
                { yPercent: -100, duration: 1.1, ease: "expo.inOut" },
                0.35,
              )
              .addLabel("reveal", 0.85);
            playIntro(tl);
          },
        })
        .from(lines, {
          yPercent: 110,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.08,
        })
        .fromTo(
          el.querySelector("[data-bar]"),
          { scaleX: 0 },
          { scaleX: 1, duration: 1.3, ease: "power2.inOut" },
          0.15,
        );
      return () => cancelAnimationFrame(lock);
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="h2-loader fixed inset-0 z-[100] flex items-center justify-center bg-abyss px-6 text-white"
    >
      <div className="w-full max-w-[340px]">
        <p className="overflow-hidden">
          <span
            data-line
            className="block text-[22px] leading-8 font-medium tracking-[-0.02em]"
          >
            Lyric Performance Group
          </span>
        </p>
        <p className="overflow-hidden">
          <span
            data-line
            className="h2-serif block text-xl leading-7 text-ember"
          >
            Frontline 360
          </span>
        </p>
        <span
          data-track
          className="mt-6 block h-px w-full overflow-hidden bg-white/15"
        >
          <span
            data-bar
            className="block h-full w-full origin-left scale-x-0 bg-white"
          />
        </span>
      </div>
    </div>
  );
}
