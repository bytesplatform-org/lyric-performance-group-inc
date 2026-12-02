"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { facts, leader } from "../content";
import { Cta } from "./cta";
import { gsap, SplitText, useGSAP, MQ } from "./gsap";
import { onIntro } from "./intro";

// Stock clips from Mixkit, played one after another behind the wordmark.
const clips = ["walkthrough", "inspector", "floor", "corridor"];
const HOLD = 7000;
const FADE = 1400;

/**
 * Four clips crossfading over the hero photo. Only the clip on screen and the
 * one after it are ever downloaded, playback stops while the hero is out of
 * view, and with reduced motion nothing loads and the photo stays.
 */
function HeroVideos() {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el || !window.matchMedia(MQ.motion).matches) return;
    const videos = Array.from(el.querySelectorAll("video"));
    const source = (i: number) => `/videos/hero-${clips[i]}.mp4`;
    let current = -1;
    let visible = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const pauses = new Set<ReturnType<typeof setTimeout>>();

    const show = (i: number) => {
      const video = videos[i];
      if (!video.getAttribute("src")) video.src = source(i);
      if (i !== current) video.currentTime = 0;
      video
        .play()
        .then(() => {
          if (!visible) return video.pause();
          const previous = current;
          current = i;
          videos.forEach((other, n) => {
            other.style.opacity = n === i ? "1" : "0";
          });
          if (previous >= 0 && previous !== i) {
            const id = setTimeout(() => {
              pauses.delete(id);
              if (current !== previous) videos[previous].pause();
            }, FADE);
            pauses.add(id);
          }
          // Fetch the next clip while this one plays.
          const next = (i + 1) % videos.length;
          if (!videos[next].getAttribute("src")) {
            videos[next].preload = "auto";
            videos[next].src = source(next);
          }
          clearTimeout(timer);
          timer = setTimeout(() => show(next), HOLD);
        })
        .catch(() => {});
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      clearTimeout(timer);
      if (visible) show(Math.max(current, 0));
      else videos.forEach((video) => video.pause());
    });
    observer.observe(el);

    return () => {
      observer.disconnect();
      clearTimeout(timer);
      pauses.forEach(clearTimeout);
      videos.forEach((video) => video.pause());
    };
  }, []);

  return (
    <div ref={wrap} aria-hidden="true" className="absolute inset-0">
      {clips.map((clip) => (
        <video
          key={clip}
          muted
          loop
          playsInline
          preload="none"
          tabIndex={-1}
          className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-[1400ms] ease-in-out"
        />
      ))}
    </div>
  );
}

/**
 * Hero: the Frontline 360 wordmark across black-and-white plant footage, with
 * the tagline in the page's italic serif and the three pillars of Frontline
 * Leader in a row beneath. It holds still while the statement slides over it:
 * the footage pushes in and the wordmark swells past the viewer and fades.
 */
function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = root.current;
      if (!section) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const title = section.querySelector<HTMLElement>("[data-title]");
        const split = title
          ? SplitText.create(title, {
              type: "chars",
              charsClass: "inline-block",
            })
          : null;

        const off = onIntro((tl) => {
          tl.from(
            section.querySelector("[data-photo]"),
            { scale: 1.25, duration: 2.2, ease: "expo.out" },
            "reveal-=0.3",
          );
          if (split) {
            tl.from(
              split.chars,
              {
                yPercent: 115,
                duration: 1.2,
                ease: "expo.out",
                stagger: 0.035,
              },
              "reveal",
            );
          }
          tl.from(
            section.querySelectorAll("[data-rule]"),
            { scaleX: 0, duration: 1.2, ease: "expo.out" },
            "reveal+=0.5",
          ).from(
            section.querySelectorAll("[data-fade]"),
            { autoAlpha: 0, y: 24, duration: 0.9, stagger: 0.07 },
            "reveal+=0.6",
          );
        });

        // The hero stays put while the statement slides over it, so the
        // scroll distance is measured on the wrapper, which does move.
        const out = gsap
          .timeline({
            scrollTrigger: {
              trigger: section.parentElement,
              start: "top top",
              end: () => `+=${section.offsetHeight}`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
          .to(
            section.querySelector("[data-photo-wrap]"),
            { scale: 1.3, ease: "none", duration: 1 },
            0,
          )
          .to(
            section.querySelector("[data-stage]"),
            { scale: 1.45, autoAlpha: 0, ease: "power1.in", duration: 0.7 },
            0,
          )
          .to(
            section.querySelector("[data-foot]"),
            { yPercent: -60, autoAlpha: 0, ease: "none", duration: 0.4 },
            0,
          )
          .to(
            section.querySelector("[data-dim]"),
            { autoAlpha: 1, ease: "none", duration: 1 },
            0,
          );

        // The footage and the wordmark drift against each other with the mouse.
        const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        const drift = fine
          ? (
              [
                ["[data-photo]", -28],
                ["[data-stage]", 18],
              ] as const
            ).map(([sel, amount]) => {
              const el = section.querySelector(sel);
              return {
                amount,
                x: gsap.quickTo(el, "x", { duration: 1.4, ease: "power3.out" }),
                y: gsap.quickTo(el, "y", { duration: 1.4, ease: "power3.out" }),
              };
            })
          : [];
        const onMove = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          drift.forEach((d) => {
            d.x(nx * d.amount);
            d.y(ny * d.amount);
          });
        };
        if (fine) section.addEventListener("pointermove", onMove);

        return () => {
          section.removeEventListener("pointermove", onMove);
          off();
          out.kill();
          split?.revert();
        };
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="sticky top-0 isolate flex h-svh min-h-[640px] flex-col overflow-hidden bg-abyss text-white"
    >
      <div data-photo-wrap className="absolute inset-0 -z-20">
        <div data-photo className="absolute -inset-[4%] opacity-60 grayscale">
          <Image
            src="/images/hero.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <HeroVideos />
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-b from-abyss/80 via-abyss/25 to-abyss"
      />

      <div
        data-stage
        className="flex flex-1 flex-col items-center justify-center px-5 pt-24 text-center sm:px-10"
      >
        <p data-fade className="text-[15px] font-medium text-white/75">
          Lyric Performance Group
        </p>
        <h1 className="mt-4 w-full">
          <span className="block overflow-hidden py-[0.04em]">
            <span
              data-title
              className="h2-display block text-[15.5vw] whitespace-nowrap lg:text-[16vw]"
            >
              Frontline <span className="text-ember">360</span>
            </span>
          </span>
          <span
            data-fade
            className="mt-4 block text-[26px] leading-[1.1] font-medium tracking-[-0.03em] sm:mt-6 sm:text-[40px] lg:text-[3.3vw]"
          >
            Leadership at the point of{" "}
            <span className="h2-serif text-[1.1em] text-ember">execution</span>
            <sup className="ml-1 align-super text-[0.3em] tracking-normal text-white/70">
              ™
            </sup>
          </span>
        </h1>

        <div className="mt-8 w-full max-w-[880px] sm:mt-10">
          <span data-rule className="block h-px w-full bg-white/25" />
          <ul className="grid grid-cols-3 text-left">
            {leader.pillars.map((pillar, index) => (
              <li
                key={pillar}
                data-fade
                className="flex flex-col gap-1 py-4 pr-3 text-sm leading-5 sm:flex-row sm:items-baseline sm:justify-center sm:gap-3 sm:text-base"
              >
                <span className="h2-serif text-lg text-ember">
                  ({index + 1})
                </span>
                {pillar}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        data-dim
        aria-hidden="true"
        className="pointer-events-none invisible absolute inset-0 z-10 bg-abyss/70 opacity-0"
      />

      <div
        data-foot
        className="flex flex-wrap items-center justify-between gap-4 px-5 pb-8 sm:px-10"
      >
        <div data-fade className="flex flex-wrap items-center gap-x-7 gap-y-4">
          <Link
            href="/contact"
            data-magnet
            className="group flex h-13 items-center gap-3 rounded-full bg-ember px-7 text-base font-semibold text-navy transition-colors duration-200 hover:bg-white"
          >
            Talk to us
            <svg
              viewBox="0 0 16 16"
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="transition-transform duration-300 ease-out group-hover:rotate-45"
            >
              <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
            </svg>
          </Link>
          <Link
            href="#programs"
            className="border-b border-white/50 pb-0.5 text-base font-medium transition-colors duration-200 hover:border-ember hover:text-ember"
          >
            See the four programs
          </Link>
        </div>
        <p
          data-fade
          aria-hidden="true"
          className="hidden items-center gap-3 text-sm text-white/60 sm:flex"
        >
          Scroll
          <span className="block h-10 w-px overflow-hidden bg-white/20">
            <span className="h2-scroll-hint block h-full w-full bg-ember" />
          </span>
        </p>
      </div>
    </section>
  );
}

/**
 * The firm's statement, scrubbed by scroll: the sentence rises line by line
 * from behind a mask, the serif phrase follows and is underlined by hand, then
 * the supporting line and fact pills ease in. On the way out the block settles
 * back slightly. Scrolling up plays it all in reverse. Without motion it is a
 * plain section.
 */
export function Opening() {
  return (
    <div>
      <Hero />
      <Statement />
    </div>
  );
}

function Statement() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = root.current;
      const lead = section?.querySelector<HTMLElement>("[data-lead]");
      if (!section || !lead) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        // Everything is tied to scroll position, so it plays forward on the
        // way down and backward on the way up.
        const scrubbed = (start: string, end: string) => ({
          trigger: section,
          start,
          end,
          scrub: 0.6,
        });

        // Reading highlight: the sentence sits dimmed and each word lights up
        // in turn as it scrolls past, as if read aloud.
        const split = SplitText.create(lead, {
          type: "words",
          autoSplit: true,
          onSplit: (self) =>
            gsap.fromTo(
              self.words,
              { opacity: 0.12, filter: "blur(3px)" },
              {
                opacity: 1,
                filter: "blur(0px)",
                ease: "none",
                stagger: 0.1,
                scrollTrigger: scrubbed("top 80%", "top 20%"),
              },
            ),
        });

        const rest = gsap
          .timeline({
            scrollTrigger: scrubbed("top 40%", "top 0%"),
            defaults: { ease: "power2.out" },
          })
          .from("[data-phrase-text]", { yPercent: 125, duration: 1 }, 0)
          .fromTo(
            "[data-underline]",
            { strokeDashoffset: 1 },
            { strokeDashoffset: 0, duration: 1, ease: "power1.inOut" },
            0.8,
          )
          .from("[data-sub]", { autoAlpha: 0, y: 30, duration: 0.8 }, 1.2)
          .from(
            "[data-pill]",
            { autoAlpha: 0, y: 24, duration: 0.6, stagger: 0.2 },
            1.7,
          )
          .from("[data-cta]", { autoAlpha: 0, y: 24, duration: 0.6 }, 2.5);

        // Leaving: the block eases back and dims as the next section arrives.
        const leave = gsap.to("[data-body]", {
          scale: 0.96,
          autoAlpha: 0.25,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "bottom 75%",
            end: "bottom 10%",
            scrub: true,
          },
        });

        return () => {
          rest.kill();
          leave.kill();
          split.revert();
        };
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="relative z-10 rounded-t-[32px] bg-abyss px-5 py-24 text-white sm:px-10 lg:rounded-t-[56px] lg:py-40"
    >
      <div data-body className="mx-auto w-full max-w-[1080px] origin-top">
        <p className="text-[28px] leading-[1.18] font-medium tracking-[-0.03em] sm:text-[44px] lg:text-[3.6vw]">
          <span data-lead className="block">
            Lyric Performance Group helps industrial organizations strengthen
            frontline leadership
          </span>
          <span className="relative inline-block">
            <span className="block overflow-hidden pb-[0.18em]">
              <span
                data-phrase-text
                className="h2-serif block text-[1.06em] text-ember"
              >
                where the work gets done.
              </span>
            </span>
            <svg
              viewBox="0 0 500 20"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-[0.26em] w-full overflow-visible"
            >
              <path
                data-underline
                d="M3 12 C 70 2, 150 19, 235 9 S 400 3, 497 11"
                fill="none"
                stroke="var(--color-ember)"
                strokeWidth="3"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset="0"
              />
            </svg>
          </span>
        </p>
        <p
          data-sub
          className="mt-8 max-w-[40rem] text-lg leading-7 text-white/80"
        >
          Every engagement is delivered on site, tailored to the plant, and
          built to leave lasting capability, not dependence.
        </p>
        <ul className="mt-10 flex flex-wrap gap-2">
          {facts.map((fact) => (
            <li
              key={fact}
              data-pill
              className="rounded-full border border-white/30 px-4 py-2 text-sm transition-colors duration-200 hover:border-ember hover:bg-ember hover:text-navy"
            >
              {fact}
            </li>
          ))}
        </ul>
        <div data-cta className="mt-10 flex flex-wrap gap-3">
          <Cta href="/frontline-360" tone="ember">
            How Frontline 360 works
          </Cta>
          <Cta href="/contact" tone="outlineLight">
            Talk to us
          </Cta>
        </div>
      </div>
    </section>
  );
}
