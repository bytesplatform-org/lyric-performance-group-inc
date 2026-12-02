import type { ReactNode } from "react";
import Link from "next/link";

export function Arrow({ className = "" }: { className?: string }) {
  return (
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
      className={className}
    >
      <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
    </svg>
  );
}

// Filled tones are the main action; the outlines sit beside them as the second.
const tones = {
  ember: "bg-ember text-navy hover:bg-white",
  navy: "bg-navy text-white hover:bg-ember hover:text-navy",
  outlineLight: "border border-white/35 text-white hover:bg-white hover:text-navy",
  outlineDark: "border border-navy/30 text-navy hover:bg-navy hover:text-white",
};

/** The pill button used for every call to action below the hero. */
export function Cta({
  href,
  tone,
  children,
  className = "",
}: {
  href: string;
  tone: keyof typeof tones;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      data-magnet
      className={`group/cta flex h-12 w-fit items-center gap-3 rounded-full px-6 text-base font-semibold whitespace-nowrap transition-colors duration-200 ${tones[tone]} ${className}`}
    >
      {children}
      <Arrow className="transition-transform duration-300 ease-out group-hover/cta:rotate-45" />
    </Link>
  );
}
