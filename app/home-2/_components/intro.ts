"use client";

/**
 * Lets the loader and the hero share one clock. The hero registers its
 * entrance with `onIntro`; when the loader lifts it builds a timeline and
 * hands it to every registered entrance (at the "reveal" label).
 */
type Entrance = (tl: gsap.core.Timeline) => void;

const entrances = new Set<Entrance>();
let finished = false;

export function onIntro(fn: Entrance) {
  if (finished) return () => {};
  entrances.add(fn);
  return () => entrances.delete(fn);
}

export function playIntro(tl: gsap.core.Timeline) {
  if (finished) return;
  finished = true;
  entrances.forEach((fn) => fn(tl));
  entrances.clear();
}
