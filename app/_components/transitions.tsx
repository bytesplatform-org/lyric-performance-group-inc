"use client";

import { useRef } from "react";
import { leader, programs } from "../content";
import { gsap, SplitText, useGSAP, MQ } from "./gsap";

/**
 * Headline reveal: every word swings up from behind its line, scrubbed by
 * scroll. Call inside a matchMedia(MQ.motion) block and revert on cleanup.
 */
export function riseWords(target: HTMLElement) {
  return SplitText.create(target, {
    type: "lines,words",
    mask: "lines",
    autoSplit: true,
    onSplit: (self) => {
      // Room for descenders and the italic serif inside the one-line masks.
      gsap.set(self.masks, {
        paddingTop: "0.08em",
        marginTop: "-0.08em",
        paddingBottom: "0.24em",
        marginBottom: "-0.24em",
      });
      return gsap.from(self.words, {
        yPercent: 150,
        rotation: 9,
        transformOrigin: "0% 100%",
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: {
          trigger: target,
          start: "top 94%",
          end: "top 48%",
          scrub: 0.6,
        },
      });
    },
  });
}

/**
 * A dome on top of a section: the section's colour bulges up into the one
 * above and flattens as it arrives. Sits inside a `relative` section.
 */
export function CurveTop({ tone }: { tone: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MQ.motion, () => {
      gsap.fromTo(
        el,
        { scaleY: 1 },
        {
          scaleY: 0,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom 30%",
            scrub: true,
          },
        },
      );
    });
  });

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute bottom-full left-1/2 h-[10vw] w-[130%] origin-bottom -translate-x-1/2 translate-y-px rounded-t-[100%] motion-reduce:hidden ${tone}`}
    />
  );
}

/**
 * A staircase wipe on top of a section: bars of the section's colour climb
 * over the one above, one after another. Sits inside a `relative` section.
 */
export function Shutters({ tone, bars = 6 }: { tone: string; bars?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MQ.motion, () => {
      gsap.fromTo(
        el.children,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "power1.inOut",
          stagger: 0.14,
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom 55%",
            scrub: 0.4,
          },
        },
      );
    });
  });

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-full flex h-[12vh] translate-y-px motion-reduce:hidden lg:h-[20vh]"
    >
      {Array.from({ length: bars }, (_, index) => (
        // Slightly wider than its slot so no hairline shows between bars.
        <span key={index} className={`-mr-px flex-1 origin-bottom ${tone}`} />
      ))}
    </div>
  );
}

const rows = [
  { words: leader.pillars, outline: false },
  {
    words: [leader, ...programs].map((program) => program.name),
    outline: true,
  },
];

/**
 * Two lines of oversized type that slide past each other as the page scrolls:
 * the three pillars one way, the four programs the other.
 */
export function Marquee() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.utils.toArray<HTMLElement>("[data-row]").forEach((row, index) => {
          gsap.fromTo(
            row,
            { xPercent: index % 2 ? -30 : 0 },
            {
              xPercent: index % 2 ? 0 : -30,
              ease: "none",
              scrollTrigger: {
                trigger: root.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.5,
              },
            },
          );
        });
      });
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="overflow-hidden bg-white pt-16 text-navy select-none lg:pt-24"
    >
      {rows.map((row, index) => (
        <p
          key={index}
          data-row
          className="flex w-max items-center text-[15vw] leading-[1.08] font-medium tracking-[-0.04em] whitespace-nowrap lg:text-[9vw]"
        >
          {[...row.words, ...row.words, ...row.words].map((word, n) => (
            <span key={n} className="flex items-center">
              <span
                className={
                  row.outline
                    ? "text-transparent [-webkit-text-stroke:1.5px_var(--color-navy)]"
                    : n % 2
                      ? "h2-serif text-[1.08em] text-[#d9590f]"
                      : ""
                }
              >
                {word}
              </span>
              <span className="mx-[0.35em] inline-block size-[0.14em] rounded-full bg-ember" />
            </span>
          ))}
        </p>
      ))}
    </div>
  );
}
