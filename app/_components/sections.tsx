"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { contact, leader, ncoTools, programs } from "../content";
import { Arrow, Cta } from "./cta";
import { gsap, SplitText, useGSAP, MQ } from "./gsap";
import { CurveTop, riseWords } from "./transitions";

const pad = "px-5 sm:px-10";
const h2 =
  "text-[40px] leading-[1.02] font-medium tracking-[-0.04em] sm:text-[60px] lg:text-[5vw]";

/* -------------------------------------------------------------------------- */
/* Programs: a deck. Each card sticks, and the next one slides over it.        */
/* -------------------------------------------------------------------------- */

// Stock photos are from Unsplash (free licence) and stand in for client photos.
const deck = [
  {
    ...leader,
    photo: "leader-coach.jpg",
    position: "object-[70%_center]",
    tone: "bg-navy text-white",
    soft: "text-white/70",
    line: "border-white/20",
    button: "bg-white text-navy group-hover:bg-ember",
  },
  {
    ...programs[0],
    photo: "manager-walk.jpg",
    position: "object-[35%_center]",
    tone: "bg-[#e7e0d3] text-navy",
    soft: "text-navy-2",
    line: "border-navy/20",
    button: "bg-navy text-white group-hover:bg-ember group-hover:text-navy",
  },
  {
    ...programs[1],
    photo: "safety-briefing.jpg",
    position: "object-[65%_center]",
    tone: "bg-ember text-navy",
    soft: "text-navy/80",
    line: "border-navy/25",
    button: "bg-navy text-white group-hover:bg-white group-hover:text-navy",
  },
  {
    ...programs[2],
    photo: "performance-floor.jpg",
    position: "object-[80%_center]",
    tone: "bg-abyss text-white",
    soft: "text-white/70",
    line: "border-white/20",
    button: "bg-white text-navy group-hover:bg-ember",
  },
];

export function Programs() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MQ.motion, () => {
        const title = riseWords(root.current!.querySelector("h2")!);
        gsap.from("[data-head] > :not(h2)", {
          y: 40,
          autoAlpha: 0,
          duration: 1,
          ease: "power2.out",
          stagger: 0.25,
          scrollTrigger: {
            trigger: "[data-head]",
            start: "top 92%",
            end: "top 45%",
            scrub: 0.6,
          },
        });
        gsap.from("[data-after] > *", {
          y: 30,
          autoAlpha: 0,
          duration: 1,
          ease: "power2.out",
          stagger: 0.2,
          scrollTrigger: {
            trigger: "[data-after]",
            start: "top 96%",
            end: "top 66%",
            scrub: 0.6,
          },
        });
        gsap.utils.toArray<HTMLElement>("[data-card]").forEach((card) => {
          gsap.fromTo(
            card.querySelector("[data-img]"),
            { scale: 1.3 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "top 15%",
                scrub: true,
              },
            },
          );
          // The photo wipes in from the right edge as the card arrives.
          gsap.fromTo(
            card.querySelector("[data-wipe]"),
            { clipPath: "inset(0% 0% 0% 100%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              ease: "power2.inOut",
              scrollTrigger: {
                trigger: card,
                start: "top 92%",
                end: "top 30%",
                scrub: 0.6,
              },
            },
          );
        });
        return () => title.revert();
      });

      // The cards underneath shrink back a step each time one lands on top.
      mm.add(MQ.desktopMotion, () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-card]");
        const last = cards[cards.length - 1];
        cards.forEach((card, index) => {
          const next = cards[index + 1];
          if (!next) return;
          gsap.to(card.querySelector("[data-face]"), {
            scale: 1 - (cards.length - 1 - index) * 0.035,
            ease: "none",
            scrollTrigger: {
              trigger: next,
              start: "top bottom",
              endTrigger: last,
              end: "top 120px",
              scrub: true,
            },
          });
          // ...and dims, so the card on top reads as nearer.
          gsap.to(card.querySelector("[data-shade]"), {
            opacity: 0.45,
            ease: "none",
            scrollTrigger: {
              trigger: next,
              start: "top bottom",
              end: "top 120px",
              scrub: true,
            },
          });
        });
        // The card under the mouse leans toward it.
        const fine = window.matchMedia(
          "(hover: hover) and (pointer: fine)",
        ).matches;
        const offs = fine
          ? cards.map((card) => {
              const layer =
                card.querySelector<HTMLElement>("[data-hover-tilt]")!;
              gsap.set(layer, { transformPerspective: 1600 });
              const rx = gsap.quickTo(layer, "rotationX", {
                duration: 0.6,
                ease: "power3.out",
              });
              const ry = gsap.quickTo(layer, "rotationY", {
                duration: 0.6,
                ease: "power3.out",
              });
              const move = (e: PointerEvent) => {
                const box = layer.getBoundingClientRect();
                ry(((e.clientX - box.left) / box.width - 0.5) * 7);
                rx(-((e.clientY - box.top) / box.height - 0.5) * 6);
              };
              const leave = () => {
                rx(0);
                ry(0);
              };
              layer.addEventListener("pointermove", move);
              layer.addEventListener("pointerleave", leave);
              return () => {
                layer.removeEventListener("pointermove", move);
                layer.removeEventListener("pointerleave", leave);
              };
            })
          : [];
        return () => offs.forEach((off) => off());
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="programs"
      className={`relative z-10 scroll-mt-10 bg-paper pt-24 pb-24 text-navy lg:pt-36 lg:pb-40 ${pad}`}
    >
      <CurveTop tone="bg-paper" />
      <div data-head className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <h2 className={`${h2} lg:col-span-8`}>
          Four programs,
          <br />
          <span className="h2-serif text-[1.08em] text-[#d9590f]">
            one system
          </span>
        </h2>
        <p className="max-w-[26rem] text-lg leading-7 text-navy-2 lg:col-span-4">
          Every program runs as three-hour sessions about a week apart, with a
          field assignment on the participant’s own shift in between.
        </p>
      </div>

      <div className="mt-12 space-y-5 lg:mt-20 lg:space-y-8">
        {deck.map((program, index) => (
          <article
            key={program.name}
            data-card
            className="lg:sticky"
            style={{ top: `${88 + index * 18}px` }}
          >
            <div data-hover-tilt>
              <div
                data-face
                className={`group relative grid origin-top overflow-hidden rounded-[32px] lg:h-[min(74vh,680px)] lg:grid-cols-2 ${program.tone}`}
              >
                <div className="flex flex-col p-7 sm:p-10 lg:p-12">
                  <div className="flex items-center justify-between">
                    <p className="h2-serif text-[28px] leading-none">
                      ({program.number})
                    </p>
                    <p className={`text-sm ${program.soft}`}>
                      {program.format}
                    </p>
                  </div>
                  <h3 className="mt-10 text-[40px] leading-[1] font-medium tracking-[-0.04em] sm:text-[56px] lg:mt-auto lg:text-[4.4vw]">
                    <Link
                      href={program.href}
                      className="after:absolute after:inset-0 after:rounded-[32px]"
                    >
                      {program.name}
                    </Link>
                  </h3>
                  <p
                    className={`mt-5 max-w-[30rem] text-lg leading-7 ${program.soft}`}
                  >
                    {program.summary}
                  </p>
                  <dl
                    className={`mt-8 grid gap-x-8 gap-y-4 border-t pt-5 sm:grid-cols-2 ${program.line}`}
                  >
                    <div>
                      <dt className={`text-sm ${program.soft}`}>For</dt>
                      <dd className="mt-1 text-base leading-6 font-medium">
                        {program.audience}
                      </dd>
                    </div>
                    <div>
                      <dt className={`text-sm ${program.soft}`}>Leaves with</dt>
                      <dd className="mt-1 text-base leading-6 font-medium">
                        {program.leavesWith}
                      </dd>
                    </div>
                  </dl>
                  <p
                    aria-hidden="true"
                    className={`mt-8 flex h-12 w-fit items-center gap-3 rounded-full px-6 text-base font-semibold transition-colors duration-200 ${program.button}`}
                  >
                    Explore the program
                    <Arrow className="transition-transform duration-300 ease-out group-hover:rotate-45" />
                  </p>
                </div>
                <div
                  data-wipe
                  className="relative aspect-[4/3] overflow-hidden lg:aspect-auto"
                >
                  <Image
                    data-img
                    src={`/images/programs/${program.photo}`}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className={`object-cover ${program.position}`}
                  />
                </div>
                <div
                  data-shade
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-abyss opacity-0"
                />
              </div>
            </div>
          </article>
        ))}
      </div>

      <div
        data-after
        className="mt-12 flex flex-col gap-8 rounded-[32px] bg-white p-7 sm:p-10 lg:mt-20 lg:flex-row lg:items-center lg:justify-between lg:p-12"
      >
        <div>
          <h3 className="text-[32px] leading-[1.05] font-medium tracking-[-0.03em] sm:text-[44px] lg:text-[3.2vw]">
            Not sure which one{" "}
            <span className="h2-serif text-[1.08em] text-[#d9590f]">fits</span>?
          </h3>
          <p className="mt-4 max-w-[34rem] text-lg leading-7 text-navy-2">
            Tell us who you want to develop and what the plant is working on. We
            will point you to the program that matches.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <Cta href="/contact" tone="navy">
            Ask which program fits
          </Cta>
          <a
            href={contact.phoneHref}
            className="border-b border-navy/40 pb-0.5 text-base font-medium tabular-nums transition-colors duration-200 hover:border-[#d9590f] hover:text-[#d9590f]"
          >
            Call {contact.phone}
          </a>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* How it runs: Frontline Leader laid out on a calendar, start to follow-up.   */
/* -------------------------------------------------------------------------- */

const sessions = leader.pillars.map((pillar, index) => ({
  week: `Week ${index + 1}`,
  name: pillar,
}));

export function HowItRuns() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // Desktop: the calendar pins and a lit point runs along it. Each time
      // it reaches a week the node pulses and that session rises into place.
      mm.add(MQ.desktopMotion, () => {
        const rail = root.current!.querySelector<HTMLElement>("[data-rail]")!;
        const items = gsap.utils.toArray<HTMLElement>("[data-step]", rail);
        const RUN = 4;
        const tl = gsap.timeline({
          defaults: { ease: "power2.out" },
          scrollTrigger: {
            trigger: rail,
            start: "center 55%",
            end: "+=140%",
            pin: true,
            scrub: 0.6,
          },
        });
        tl.fromTo(
          "[data-progress]",
          { scaleX: 0 },
          { scaleX: 1, duration: RUN, ease: "none" },
          0,
        ).fromTo(
          "[data-runner]",
          { left: "0%" },
          { left: "100%", duration: RUN, ease: "none" },
          0,
        );
        items.forEach((item) => {
          const node = item.querySelector("[data-node]")!;
          // When the runner reaches this node, as a share of the whole run.
          const at =
            ((node.getBoundingClientRect().left -
              rail.getBoundingClientRect().left) /
              rail.offsetWidth) *
            RUN;
          tl.fromTo(
            node,
            { scale: 0.4, opacity: 0.25 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.35,
              ease: "back.out(3)",
            },
            at,
          )
            .fromTo(
              item.querySelector("[data-ripple]"),
              { scale: 1, autoAlpha: 0.9 },
              { scale: 2.6, autoAlpha: 0, duration: 0.6, ease: "power1.out" },
              at,
            )
            .from(
              item.querySelectorAll("[data-session], [data-follow]"),
              {
                yPercent: 60,
                rotationX: -50,
                transformPerspective: 900,
                transformOrigin: "50% 0%",
                autoAlpha: 0,
                duration: 0.6,
                stagger: 0.12,
              },
              at + 0.05,
            )
            .from(
              item.querySelectorAll("[data-field]"),
              { autoAlpha: 0, scale: 0.7, duration: 0.4 },
              at + 0.35,
            );
        });
        tl.to({}, { duration: 0.6 });
      });

      mm.add(MQ.mobileMotion, () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: "[data-rail]",
            start: "top 88%",
            end: "top 28%",
            scrub: 0.6,
          },
          defaults: { ease: "power2.out" },
        });
        tl.from(
          "[data-line]",
          { scaleX: 0, scaleY: 0, duration: 1.6, ease: "power2.inOut" },
          0,
        )
          .from(
            "[data-session]",
            { y: 50, autoAlpha: 0, rotation: -4, duration: 1, stagger: 0.22 },
            0.1,
          )
          .from(
            "[data-field]",
            { autoAlpha: 0, scale: 0.8, duration: 0.6, stagger: 0.22 },
            0.4,
          )
          .from(
            "[data-follow]",
            { autoAlpha: 0, x: -24, duration: 0.8, stagger: 0.15 },
            0.9,
          );
      });

      mm.add(MQ.motion, () => {
        gsap.from("[data-how-cta] > *", {
          y: 30,
          autoAlpha: 0,
          duration: 1,
          ease: "power2.out",
          stagger: 0.2,
          scrollTrigger: {
            trigger: "[data-how-cta]",
            start: "top 96%",
            end: "top 66%",
            scrub: 0.6,
          },
        });
        const title = riseWords(root.current!.querySelector("h2")!);
        gsap.from("[data-how-head] > :not(h2)", {
          y: 40,
          autoAlpha: 0,
          duration: 1,
          ease: "power2.out",
          stagger: 0.25,
          scrollTrigger: {
            trigger: "[data-how-head]",
            start: "top 92%",
            end: "top 45%",
            scrub: 0.6,
          },
        });
        return () => title.revert();
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className={`bg-white pt-16 pb-24 text-navy lg:pt-24 lg:pb-36 ${pad}`}
    >
      <div data-how-head className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <h2 className={`${h2} lg:col-span-8`}>
          Taught in the room,
          <br />
          <span className="h2-serif text-[1.08em] text-[#d9590f]">
            used on the shift
          </span>
        </h2>
        <p className="max-w-[26rem] text-lg leading-7 text-navy-2 lg:col-span-4">
          Here is Frontline Leader on a calendar: three sessions a week apart,
          field work in between, and follow-ups after the plan is in motion.
        </p>
      </div>

      <div data-rail className="relative mt-14 lg:mt-24">
        {/* The calendar line: across on desktop, down the side on mobile. */}
        <span
          data-line
          aria-hidden="true"
          className="absolute top-0 left-[19px] block h-full w-px origin-top bg-navy/20 lg:top-[27px] lg:left-0 lg:h-px lg:w-full lg:origin-left"
        />
        <span
          data-progress
          aria-hidden="true"
          className="absolute top-[27px] left-0 hidden h-[3px] w-full origin-left -translate-y-1/2 scale-x-0 bg-ember motion-safe:lg:block"
        />
        <span
          data-runner
          aria-hidden="true"
          className="absolute top-[27px] left-0 hidden size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ember shadow-[0_0_0_8px_rgba(240,120,42,0.22),0_0_24px_6px_rgba(240,120,42,0.55)] motion-safe:lg:block"
        />
        <ol className="relative grid gap-8 lg:grid-cols-[repeat(3,minmax(0,1fr))_0.9fr] lg:gap-6">
          {sessions.map((session, index) => (
            <li key={session.name} data-step className="relative pl-14 lg:pl-0">
              <div className="flex items-center gap-3 lg:h-14">
                <span
                  data-node
                  className="absolute left-0 flex size-10 items-center justify-center rounded-full bg-navy text-sm font-semibold text-white lg:relative lg:size-14 lg:text-base"
                >
                  <span
                    data-ripple
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full border-2 border-ember opacity-0"
                  />
                  {index + 1}
                </span>
                <span className="rounded-full bg-white px-1 text-sm font-medium text-navy-2 lg:px-3">
                  {session.week}
                </span>
              </div>
              <div
                data-session
                className="mt-3 rounded-[24px] bg-mist p-6 lg:mt-6 lg:p-7"
              >
                <p className="text-sm text-navy-2">
                  Session {index + 1} · 3 hours
                </p>
                <p className="mt-6 text-[30px] leading-[1.05] font-medium tracking-[-0.03em] lg:text-[2.5vw]">
                  {session.name}
                </p>
              </div>
              <p
                data-field
                className="mt-3 flex w-fit items-center gap-2 rounded-full border border-dashed border-navy/35 px-4 py-2 text-sm"
              >
                <span className="size-1.5 rounded-full bg-ember" />
                {index < 2
                  ? "Field assignment on their own shift"
                  : "Leaves with a 30-Day Action Plan"}
              </p>
            </li>
          ))}
          <li data-step className="relative pl-14 lg:pl-0">
            <div className="flex items-center gap-3 lg:h-14">
              <span
                data-node
                className="absolute left-0 flex size-10 items-center justify-center rounded-full bg-ember text-navy lg:relative lg:size-14"
              >
                <span
                  data-ripple
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full border-2 border-ember opacity-0"
                />
                <Arrow className="rotate-45" />
              </span>
              <span className="rounded-full bg-white px-1 text-sm font-medium text-navy-2 lg:px-3">
                After the sessions
              </span>
            </div>
            <div className="mt-3 space-y-3 lg:mt-6">
              {["Day 30", "Day 60"].map((day) => (
                <div
                  key={day}
                  data-follow
                  className="flex items-baseline justify-between rounded-[24px] bg-navy px-6 py-5 text-white lg:px-7"
                >
                  <p className="text-[30px] leading-none font-medium tracking-[-0.03em] lg:text-[2.5vw]">
                    {day}
                  </p>
                  <p className="text-sm text-white/70">Follow-up</p>
                </div>
              ))}
            </div>
          </li>
        </ol>
      </div>

      <div
        data-how-cta
        className="mt-14 flex flex-col gap-6 border-t border-navy/15 pt-8 lg:mt-20 lg:flex-row lg:items-center lg:justify-between"
      >
        <p className="max-w-[34rem] text-[22px] leading-8 font-medium tracking-[-0.02em]">
          Three weeks of sessions on site, scheduled around your shifts.
        </p>
        <div className="flex flex-wrap gap-3">
          <Cta href="/contact" tone="navy">
            Plan a cohort
          </Cta>
          <Cta href={leader.href} tone="outlineDark">
            See Frontline Leader
          </Cta>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* NCO tools: four pocket cards that land from a loose pile into a row.        */
/* -------------------------------------------------------------------------- */

const pile = [
  { rotation: -13, xPercent: 110, y: 70 },
  { rotation: 9, xPercent: 38, y: -30 },
  { rotation: -6, xPercent: -38, y: 90 },
  { rotation: 14, xPercent: -110, y: 20 },
];

export function Tools() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const cards = gsap.utils.toArray<HTMLElement>("[data-pocket]");

      mm.add(MQ.motion, () => {
        const title = riseWords(root.current!.querySelector("h2")!);
        // The section arrives as a narrower rounded panel and opens out to
        // the full width of the page.
        gsap.fromTo(
          root.current,
          { clipPath: "inset(0% 7% 0% 7% round 56px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 0px)",
            ease: "power1.inOut",
            scrollTrigger: {
              trigger: root.current,
              start: "top bottom",
              end: "top 20%",
              scrub: true,
            },
          },
        );
        // The two photos open like doors, from the middle outwards.
        gsap.utils
          .toArray<HTMLElement>("[data-door]")
          .forEach((door, index) => {
            gsap.fromTo(
              door,
              {
                clipPath: index
                  ? "inset(0% 100% 0% 0% round 32px)"
                  : "inset(0% 0% 0% 100% round 32px)",
              },
              {
                clipPath: "inset(0% 0% 0% 0% round 32px)",
                ease: "power2.inOut",
                scrollTrigger: {
                  trigger: "[data-banner]",
                  start: "top 92%",
                  end: "top 30%",
                  scrub: 0.6,
                },
              },
            );
          });
        gsap.from("[data-tools-head] > :not(h2)", {
          y: 40,
          autoAlpha: 0,
          duration: 1,
          ease: "power2.out",
          stagger: 0.25,
          scrollTrigger: {
            trigger: "[data-tools-head]",
            start: "top 92%",
            end: "top 45%",
            scrub: 0.6,
          },
        });
        gsap.from("[data-tools-cta] > *", {
          y: 30,
          autoAlpha: 0,
          duration: 1,
          ease: "power2.out",
          stagger: 0.2,
          scrollTrigger: {
            trigger: "[data-tools-cta]",
            start: "top 96%",
            end: "top 66%",
            scrub: 0.6,
          },
        });
        gsap.fromTo(
          "[data-banner-img]",
          { yPercent: -8, scale: 1.16 },
          {
            yPercent: 8,
            scale: 1.16,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-banner]",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
        return () => title.revert();
      });

      // Desktop: the row pins. The cards are dealt in from a loose pile,
      // then each one is called forward in turn while the rest fall back.
      mm.add(MQ.desktopMotion, () => {
        const faces = cards.map((card) => card.firstElementChild!);
        const tl = gsap.timeline({
          defaults: { ease: "power2.out" },
          scrollTrigger: {
            trigger: "[data-pocket-stage]",
            start: "center 55%",
            end: "+=220%",
            pin: true,
            scrub: 0.7,
          },
        });
        cards.forEach((card, index) => {
          tl.fromTo(
            card,
            {
              ...pile[index % pile.length],
              yPercent: 120,
              rotationX: 45,
              transformPerspective: 1000,
              autoAlpha: 0,
            },
            {
              rotation: 0,
              xPercent: 0,
              y: 0,
              yPercent: 0,
              rotationX: 0,
              autoAlpha: 1,
              duration: 1,
            },
            index * 0.12,
          );
        });
        cards.forEach((_, k) => {
          const at = 1.6 + k;
          cards.forEach((card, i) => {
            tl.to(
              card,
              {
                y: i === k ? -36 : 0,
                scale: i === k ? 1.06 : 0.95,
                opacity: i === k ? 1 : 0.35,
                duration: 0.5,
              },
              at,
            );
            tl.to(
              faces[i],
              {
                backgroundColor: i === k ? "#f0782a" : "#f7f4ee",
                duration: 0.5,
              },
              at,
            );
          });
        });
        tl.to(
          cards,
          { y: 0, scale: 1, opacity: 1, duration: 0.5 },
          1.6 + cards.length,
        )
          .to(faces, { backgroundColor: "#f7f4ee", duration: 0.5 }, "<")
          .to({}, { duration: 0.4 });
      });

      mm.add(MQ.mobileMotion, () => {
        cards.forEach((card, index) => {
          gsap.from(card, {
            rotation: pile[index % pile.length].rotation / 2,
            y: 40,
            autoAlpha: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 96%",
              end: "top 62%",
              scrub: 0.6,
            },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <div className="bg-white">
      <section
        ref={root}
        className={`overflow-hidden bg-navy pt-24 pb-[calc(6rem+12vh)] text-white lg:pt-36 lg:pb-[calc(9rem+20vh)] ${pad}`}
      >
        <div
          data-tools-head
          className="grid gap-10 lg:grid-cols-12 lg:items-end"
        >
          <h2 className={`${h2} lg:col-span-7`}>
            Built on how
            <br />
            <span className="h2-serif text-[1.08em] text-ember">
              Navy NCOs
            </span>{" "}
            lead
          </h2>
          <div className="lg:col-span-5">
            <p className="max-w-[32rem] text-lg leading-7 text-white/75">
              Managing Principal Steven Wieske has more than 20 years of
              executive and operations leadership experience, with roles
              including Plant Manager and Director of Operations. His U.S. Navy
              service shaped the discipline, accountability and people
              development the programs teach.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Image
                src="/images/portrait.jpg"
                alt=""
                width={402}
                height={540}
                sizes="64px"
                className="size-16 rounded-full object-cover object-top"
              />
              <div>
                <p className="text-base leading-6 font-semibold">
                  Steven Wieske
                </p>
                <p className="text-sm leading-5 text-white/60">
                  Managing Principal
                </p>
              </div>
              <Link
                href="/about"
                className="group flex h-11 items-center gap-2 rounded-full border border-white/35 px-5 text-[15px] font-semibold transition-colors duration-200 hover:bg-white hover:text-navy sm:ml-auto"
              >
                About the firm
                <Arrow className="transition-transform duration-300 ease-out group-hover:rotate-45" />
              </Link>
            </div>
          </div>
        </div>

        <div
          data-banner
          className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:gap-5"
        >
          {[
            {
              src: "/images/navy-chief.jpg",
              alt: "A U.S. Navy senior chief in dress whites standing at parade rest beside his ship",
              label: "Learned in the Navy",
              position: "object-[22%_center]",
            },
            {
              src: "/images/plant-leaders.jpg",
              alt: "Two men in hard hats and high-visibility vests going over a tablet together in a plant",
              label: "Used on the plant floor",
              position: "object-center",
            },
          ].map((panel) => (
            <figure
              key={panel.src}
              data-door
              className="relative aspect-[4/3] overflow-hidden rounded-[32px] lg:aspect-[8/7]"
            >
              <Image
                data-banner-img
                src={panel.src}
                alt={panel.alt}
                fill
                sizes="(min-width: 640px) 50vw, 100vw"
                className={`object-cover ${panel.position}`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-abyss/90 to-transparent"
              />
              <figcaption className="absolute bottom-6 left-7 text-[22px] leading-7 font-medium tracking-[-0.02em] lg:bottom-8 lg:left-9 lg:text-[28px]">
                {panel.label}
              </figcaption>
            </figure>
          ))}
        </div>

        <div data-pocket-stage className="pt-14 lg:pt-20">
          <p className="text-lg font-medium">
            Four NCO tools, adapted for the plant floor
          </p>
          <ol
            data-pockets
            className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {ncoTools.map((tool, index) => (
              <li key={tool.name} data-pocket>
                <div className="flex h-full min-h-64 flex-col rounded-[20px] bg-paper p-6 text-navy transition-transform duration-300 ease-out hover:-translate-y-2 hover:-rotate-2">
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-xs text-navy-2">
                      Pocket tool 0{index + 1}
                    </p>
                    <span
                      className="size-3 rounded-full bg-navy"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-auto pt-10 text-[28px] leading-[1.05] font-medium tracking-[-0.03em]">
                    {tool.name}
                  </p>
                  <p className="mt-3 border-t border-navy/15 pt-3 text-[15px] leading-6 text-navy-2">
                    {tool.does}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div
          data-tools-cta
          className="mt-12 flex flex-col gap-6 lg:mt-16 lg:flex-row lg:items-center lg:justify-between"
        >
          <p className="max-w-[34rem] text-[22px] leading-8 font-medium tracking-[-0.02em]">
            Supervisors practise all four in Frontline Leader, then use them on
            their own shift.
          </p>
          <div className="flex flex-wrap gap-3">
            <Cta href="/contact" tone="ember">
              Bring them to your plant
            </Cta>
            <Cta href="/frontline-360" tone="outlineLight">
              What is Frontline 360?
            </Cta>
          </div>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Closing: an ember circle rises from the floor and fills the screen.         */
/* -------------------------------------------------------------------------- */

export function Closing() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = root.current;
      if (!section) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.fromTo(
          "[data-fill]",
          { clipPath: "circle(0% at 50% 100%)" },
          {
            clipPath: "circle(150% at 50% 100%)",
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 90%",
              end: "top 10%",
              scrub: 0.6,
            },
          },
        );
        // The headline swings up word by word out of a blur.
        const heading = section.querySelector("h2")!;
        const title = SplitText.create(heading, {
          type: "words",
          autoSplit: true,
          onSplit: (self) =>
            gsap.fromTo(
              self.words,
              {
                yPercent: 80,
                rotationX: -80,
                transformPerspective: 800,
                transformOrigin: "50% 100%",
                opacity: 0,
                filter: "blur(16px)",
              },
              {
                yPercent: 0,
                rotationX: 0,
                opacity: 1,
                filter: "blur(0px)",
                ease: "power3.out",
                stagger: 0.08,
                scrollTrigger: {
                  trigger: section,
                  start: "top 70%",
                  end: "top 15%",
                  scrub: 0.6,
                },
              },
            ),
        });
        gsap.from("[data-close] > :not(h2)", {
          y: 50,
          autoAlpha: 0,
          duration: 1,
          ease: "power2.out",
          stagger: 0.25,
          scrollTrigger: {
            trigger: section,
            start: "top 55%",
            end: "top 5%",
            scrub: 0.6,
          },
        });
        return () => title.revert();
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className={`relative isolate flex min-h-svh flex-col justify-center overflow-hidden bg-paper py-24 text-navy ${pad}`}
    >
      <div
        data-fill
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-ember"
      />
      <div
        data-close
        className="mx-auto flex w-full max-w-[1100px] flex-col items-center text-center"
      >
        <p className="text-lg font-medium">Ready when your team is</p>
        <h2 className="mt-6 text-[44px] leading-[1] font-medium tracking-[-0.04em] sm:text-[72px] lg:text-[7vw]">
          Bring frontline leadership to{" "}
          <span className="h2-serif text-[1.08em]">your team</span>
        </h2>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/contact"
            data-magnet
            className="group flex h-16 items-center gap-3 rounded-full bg-navy px-9 text-xl font-semibold text-white transition-colors duration-200 hover:bg-white hover:text-navy"
          >
            Talk to us
            <Arrow className="transition-transform duration-300 ease-out group-hover:rotate-45" />
          </Link>
          <Link
            href="#programs"
            data-magnet
            className="flex h-16 items-center rounded-full border border-navy/40 px-9 text-xl font-semibold transition-colors duration-200 hover:bg-navy hover:text-white"
          >
            See the programs
          </Link>
        </div>
        <p className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-2 text-lg">
          <a
            href={contact.phoneHref}
            className="tabular-nums underline-offset-4 hover:underline"
          >
            {contact.phone}
          </a>
          <a
            href={`mailto:${contact.email}`}
            className="break-all underline-offset-4 hover:underline"
          >
            {contact.email}
          </a>
        </p>
      </div>
    </section>
  );
}
