"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { navLinks } from "../content";
import { gsap, ScrollTrigger, useGSAP, MQ } from "./gsap";
import { onIntro } from "./intro";

/**
 * Floating pill header. It drops in with the hero, tucks away on the way down
 * the page and returns on the way up. On small screens the links fold into a
 * panel under the pill.
 */
export function Nav() {
  const root = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useGSAP(
    () => {
      const pill = root.current?.querySelector<HTMLElement>("[data-pill]");
      if (!pill) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const off = onIntro((tl) => {
          tl.from(pill, { yPercent: -180, duration: 1.1, ease: "expo.out" }, "reveal+=0.3");
        });
        const st = ScrollTrigger.create({
          start: 240,
          end: "max",
          onUpdate: (self) => {
            if (root.current?.dataset.open === "true") return;
            gsap.to(pill, {
              yPercent: self.direction === 1 ? -180 : 0,
              duration: 0.5,
              ease: "power3.out",
              overwrite: "auto",
            });
          },
        });
        return () => {
          off();
          st.kill();
        };
      });
    },
    { scope: root },
  );

  useGSAP(
    () => {
      const el = panel.current;
      if (!el) return;
      const reduce = window.matchMedia(MQ.reduce).matches;
      if (open) {
        gsap.set(el, { display: "block" });
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: -12, scale: 0.97 },
          { autoAlpha: 1, y: 0, scale: 1, duration: reduce ? 0 : 0.4, ease: "expo.out" },
        );
        if (!reduce) {
          gsap.from(el.querySelectorAll("li"), {
            autoAlpha: 0,
            y: 12,
            duration: 0.4,
            stagger: 0.04,
            delay: 0.05,
          });
        }
      } else {
        gsap.to(el, {
          autoAlpha: 0,
          y: -12,
          duration: reduce ? 0 : 0.25,
          onComplete: () => gsap.set(el, { display: "none" }),
        });
      }
    },
    { dependencies: [open] },
  );

  return (
    <header
      ref={root}
      data-open={open}
      className="pointer-events-none fixed inset-x-0 top-4 z-[70] flex justify-center px-4"
    >
      <div data-pill className="pointer-events-auto relative w-full max-w-[760px]">
        <div className="flex h-14 items-center justify-between rounded-full border border-navy/10 bg-white/85 pr-1.5 pl-2 text-navy backdrop-blur-md">
          <Link href="/" className="flex items-center gap-2.5 text-[15px] font-semibold">
            <Image
              src="/images/logo-mark.png"
              alt=""
              width={40}
              height={40}
              className="rounded-full"
            />
            <span className="hidden sm:inline">Lyric Performance Group</span>
            <span className="sm:hidden">Lyric</span>
          </Link>
          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-7">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[15px] text-navy-2 transition-colors duration-200 hover:text-navy"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-1.5">
            <Link
              href="/contact"
              data-magnet
              className="flex h-11 items-center rounded-full bg-navy px-5 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-ember hover:text-navy"
            >
              Contact
            </Link>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="h2-menu"
              onClick={() => setOpen((value) => !value)}
              className="flex h-11 items-center rounded-full border border-navy/15 px-4 text-[15px] font-semibold md:hidden"
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
        <div
          ref={panel}
          id="h2-menu"
          className="absolute inset-x-0 top-16 hidden rounded-[28px] border border-navy/10 bg-white p-3 text-navy md:!hidden"
        >
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex h-14 items-center rounded-2xl px-4 text-2xl font-medium tracking-[-0.02em] transition-colors duration-200 hover:bg-mist"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}
