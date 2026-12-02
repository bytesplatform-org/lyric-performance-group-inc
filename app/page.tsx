import { Archivo, Instrument_Serif } from "next/font/google";
import Link from "next/link";
import { contact, footerColumns, legalLinks, posts } from "./content";
import { Opening } from "./_components/hero";
import { Loader } from "./_components/loader";
import { Nav } from "./_components/nav";
import { FadeUp, SplitReveal } from "./_components/reveal";
import { Cta } from "./_components/cta";
import { Closing, HowItRuns, Programs, Tools } from "./_components/sections";
import { Marquee, Shutters } from "./_components/transitions";
import { SmoothScroll } from "./_components/smooth-scroll";
import { Pointer } from "./_components/pointer";

// The site grotesque carries everything; this italic serif is the accent voice.
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-h2-serif",
});

// The hero wordmark uses the same grotesque at its condensed width.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-h2",
});

function Posts() {
  return (
    <section className="relative z-10 bg-paper px-5 py-24 text-navy sm:px-10 lg:py-36">
      <Shutters tone="bg-paper" />
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SplitReveal
          as="h2"
          className="text-[40px] leading-[1.02] font-medium tracking-[-0.04em] sm:text-[60px] lg:text-[5vw]"
        >
          From the{" "}
          <span className="h2-serif text-[1.08em] text-[#d9590f]">blog</span>
        </SplitReveal>
        <Link
          href="/blog"
          className="flex h-11 items-center rounded-full border border-navy/25 px-5 text-[15px] font-semibold transition-colors duration-200 hover:bg-navy hover:text-white"
        >
          All posts
        </Link>
      </div>
      <FadeUp as="ul" className="mt-12 border-t border-navy/15 lg:mt-16">
        {posts.map((post, index) => (
          <li
            key={post.href}
            data-stagger
            className="group relative grid grid-cols-[48px_1fr_40px] items-center gap-x-4 border-b border-navy/15 py-7 sm:grid-cols-[96px_1fr_48px] lg:py-9"
          >
            <span className="h2-serif text-2xl text-navy-2">({index + 1})</span>
            <h3 className="max-w-[52rem] text-[22px] leading-8 font-medium tracking-[-0.02em] transition-transform duration-500 ease-out group-hover:translate-x-3 sm:text-[30px] sm:leading-10">
              <Link href={post.href} className="after:absolute after:inset-0">
                {post.title}
              </Link>
            </h3>
            <span className="flex size-10 items-center justify-center rounded-full border border-navy/20 transition-colors duration-200 group-hover:border-ember group-hover:bg-ember sm:size-12">
              <svg
                viewBox="0 0 16 16"
                width="16"
                height="16"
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
            </span>
          </li>
        ))}
      </FadeUp>
      <FadeUp className="mt-12 flex flex-col gap-6 lg:mt-16 lg:flex-row lg:items-center lg:justify-between">
        <p className="max-w-[34rem] text-[22px] leading-8 font-medium tracking-[-0.02em]">
          Seeing the same gap on your floor?
        </p>
        <div className="flex flex-wrap gap-3">
          <Cta href="/contact" tone="navy">
            Talk it through with us
          </Cta>
          <Cta href="/blog" tone="outlineDark">
            Read the blog
          </Cta>
        </div>
      </FadeUp>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-navy px-5 pb-8 text-white sm:px-10 lg:sticky lg:bottom-0">
      <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="text-[22px] leading-7 font-medium tracking-[-0.02em]">
            Lyric Performance Group
            <span className="h2-serif mt-1 block text-white/60">
              Leadership at the point of execution™
            </span>
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Cta href="/contact" tone="ember">
              Talk to us
            </Cta>
            <a
              href={contact.phoneHref}
              className="border-b border-white/40 pb-0.5 text-base font-medium tabular-nums transition-colors duration-200 hover:border-ember hover:text-ember"
            >
              {contact.phone}
            </a>
          </div>
        </div>
        {footerColumns.map((column) => (
          <div key={column.title} className="lg:col-span-3">
            <p className="text-sm text-white/55">{column.title}</p>
            <ul className="mt-5 space-y-3">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[15px] leading-5 transition-colors duration-200 hover:text-ember"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-4 border-t border-white/15 pt-6 text-sm leading-5 text-white/55 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Lyric Performance Group, Inc.</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {legalLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="transition-colors duration-200 hover:text-white"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

export default function HomeTwo() {
  return (
    <div
      className={`${serif.variable} ${archivo.variable} overflow-x-clip bg-paper`}
    >
      {/* Runs before the page paints, so a reload never restores an old scroll
          position or jumps to a leftover #section. */}
      <script
        dangerouslySetInnerHTML={{
          __html:
            'history.scrollRestoration="manual";if(location.hash)history.replaceState(null,"",location.pathname+location.search);window.scrollTo(0,0);',
        }}
      />
      <noscript>
        <style>{`.h2-loader{display:none}`}</style>
      </noscript>
      <SmoothScroll />
      <Pointer />
      <Loader />
      <Nav />
      {/* Above the footer, which waits underneath and is uncovered at the end. */}
      <main className="relative z-10">
        <Opening />
        <Programs />
        <Marquee />
        <HowItRuns />
        <Tools />
        <Posts />
        <Closing />
      </main>
      <Footer />
    </div>
  );
}
