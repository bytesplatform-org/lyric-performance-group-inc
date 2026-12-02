import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import {
  contact,
  facts,
  footerColumns,
  huddle,
  leader,
  legalLinks,
  navLinks,
  ncoTools,
  posts,
  programs,
  type Program,
} from "./content";

// Photos are optional. Drop a file into public/images and the matching slot
// picks it up on the next build; without one the layout stands on its own.
function hasImage(file: string) {
  return existsSync(path.join(process.cwd(), "public", "images", file));
}

const container = "mx-auto w-full max-w-[1360px] px-5 sm:px-8";
const hover = "transition-colors duration-150 ease-out";

function Arrow({ className = "" }: { className?: string }) {
  return (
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
      className={className}
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2 text-sm text-ink-2">
      <span className="size-1.5 rounded-full bg-ember" aria-hidden="true" />
      {children}
    </p>
  );
}

function Spec({ program, dark = false }: { program: Program; dark?: boolean }) {
  const rows = [
    ["For", program.audience],
    ["Format", program.format],
    ["Leaves with", program.leavesWith],
  ];
  return (
    <dl
      className={`grid grid-cols-[96px_1fr] gap-x-4 gap-y-2 border-t pt-4 text-sm leading-5 ${
        dark ? "border-bone/10" : "border-ink/8"
      }`}
    >
      {rows.map(([label, value]) => (
        <div key={label} className="contents">
          <dt
            className={`font-mono text-xs leading-5 ${
              dark ? "text-bone-3" : "text-ink-3"
            }`}
          >
            {label}
          </dt>
          <dd className={dark ? "text-bone" : "text-ink"}>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Hero() {
  const photo = hasImage("hero.jpg");
  return (
    <div className="p-3">
      <section className="@container relative isolate flex min-h-[min(calc(100svh-24px),920px)] flex-col overflow-hidden rounded-[20px] bg-coal text-bone">
        {photo && (
          <>
            <Image
              src="/images/hero.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="-z-20 object-cover opacity-70 grayscale"
            />
            <div
              className="absolute inset-0 -z-10 bg-linear-to-t from-coal via-coal/75 to-coal/50 lg:via-coal/55 lg:to-coal/20"
              aria-hidden="true"
            />
          </>
        )}

        <nav
          aria-label="Main"
          className="relative z-20 flex h-18 items-center justify-between px-5 sm:px-8"
        >
          <Link
            href="/"
            className="flex items-center gap-3 text-base font-semibold whitespace-nowrap"
          >
            <Image
              src="/images/logo-mark.png"
              alt=""
              width={32}
              height={32}
              className="rounded-lg"
            />
            Lyric Performance Group
          </Link>
          <ul className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`text-sm text-bone-2 hover:text-bone ${hover}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className={`hidden h-9 items-center rounded-[10px] bg-bone px-4 text-sm font-medium text-ink hover:bg-white sm:flex ${hover}`}
            >
              Contact
            </Link>
            <details className="relative md:hidden">
              <summary
                className={`flex h-9 cursor-pointer items-center rounded-[10px] border border-bone/10 bg-coal-raised px-4 text-sm font-medium hover:bg-coal-card ${hover}`}
              >
                Menu
              </summary>
              <ul className="absolute top-11 right-0 w-56 rounded-[14px] border border-bone/10 bg-coal-raised p-2">
                {[...navLinks, { label: "Contact", href: "/contact" }].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`flex h-10 items-center rounded-lg px-3 text-sm hover:bg-coal-card ${hover}`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </nav>

        <p
          aria-hidden="true"
          className="px-5 text-[14.6cqw] leading-[0.86] sm:text-[17.2cqw] font-semibold tracking-[-0.045em] whitespace-nowrap text-bone/12 select-none sm:px-8"
        >
          Frontline 360
        </p>

        <div className="flex flex-1 flex-col justify-end gap-12 px-5 pt-12 pb-10 sm:px-8">
          <div className="max-w-[660px]">
            <h1 className="text-[40px] leading-[1.04] font-medium tracking-[-0.03em] sm:text-[56px] lg:text-[68px]">
              Leadership at the point of execution
              <sup className="ml-1 align-super text-[0.3em] tracking-normal text-bone-2">
                ™
              </sup>
            </h1>
            <p className="mt-5 max-w-[34rem] text-lg leading-7 text-bone-2">
              Frontline 360 is on-site leadership training for the supervisors,
              leads and managers who run the work in manufacturing plants.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className={`flex h-12 items-center rounded-[10px] bg-ember px-5 text-base font-medium text-ink hover:bg-[#f68a42] ${hover}`}
              >
                Talk to us
              </Link>
              <Link
                href="#programs"
                className={`flex h-12 items-center rounded-[10px] border border-bone/10 bg-coal-raised px-5 text-base font-medium hover:bg-coal-card ${hover}`}
              >
                See the four programs
              </Link>
            </div>
          </div>

          {/* The hero's one object: a pocket tool card from the workbook. */}
          <aside
            aria-label="Pocket tool: start-of-shift huddle"
            className="w-full max-w-[340px] rotate-2 rounded-xl bg-bone p-6 text-ink shadow-[0_24px_48px_rgba(0,0,0,0.45)] lg:absolute lg:top-[calc(72px+7.5cqw)] lg:right-[6cqw]"
          >
            <div className="flex items-center justify-between">
              <p className="font-mono text-xs leading-4 text-ink-3">
                Pocket tool
              </p>
              <span
                className="size-3 rounded-full bg-coal"
                aria-hidden="true"
              />
            </div>
            <p className="mt-4 text-[22px] leading-7 font-medium tracking-[-0.01em]">
              Start-of-shift huddle
            </p>
            <p className="mt-1 text-sm leading-5 text-ink-2">
              Ten minutes, standing, same time and place
            </p>
            <ol className="mt-5 border-t border-ink/10">
              {huddle.map((item, index) => (
                <li
                  key={item}
                  className="flex h-10 items-center gap-4 border-b border-ink/10 text-[15px]"
                >
                  <span className="w-4 font-mono text-xs text-ink-3">
                    {index + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
            <p className="mt-4 font-mono text-xs leading-4 text-ink-3">
              Frontline Leader · Session 3
            </p>
          </aside>
        </div>

        <ul className="grid grid-cols-1 gap-x-8 gap-y-2 border-t border-bone/10 px-5 py-5 text-sm leading-5 text-bone-2 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
          {facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Programs() {
  const photo = hasImage("leader.jpg");
  return (
    <section id="programs" className={`${container} py-24 lg:py-32`}>
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-4 lg:pt-4">
          <SectionLabel>The Frontline 360 system</SectionLabel>
        </div>
        <div className="lg:col-span-8">
          <h2 className="text-[36px] leading-[1.08] font-medium tracking-[-0.02em] sm:text-[52px]">
            One system, four programs
          </h2>
          <p className="mt-5 max-w-[36rem] text-lg leading-7 text-ink-2">
            Every program runs as three-hour sessions about a week apart, with
            a field assignment on the participant’s own shift in between.
          </p>
        </div>
      </div>

      <div className="mt-12 grid gap-4 lg:mt-16">
        <article className="group relative isolate grid gap-12 overflow-hidden rounded-2xl bg-coal p-6 text-bone sm:p-8 lg:grid-cols-12 lg:gap-8">
          {photo && (
            <>
              <Image
                src="/images/leader.jpg"
                alt=""
                fill
                sizes="100vw"
                className="-z-20 object-cover opacity-55 grayscale"
              />
              <div
                className="absolute inset-0 -z-10 bg-linear-to-r from-coal via-coal/75 to-coal/45"
                aria-hidden="true"
              />
            </>
          )}
          <div className="flex flex-col lg:col-span-5">
            <p className="font-mono text-xs leading-4 text-bone-3">
              {leader.number}
            </p>
            <h3 className="mt-4 text-[32px] leading-9 font-medium tracking-[-0.02em]">
              <Link
                href={leader.href}
                className="after:absolute after:inset-0 after:rounded-2xl"
              >
                {leader.name}
              </Link>
            </h3>
            <p className="mt-3 mb-8 max-w-[26rem] text-base leading-6 text-bone-2">
              {leader.summary}
            </p>
            <div className="mt-auto">
              <Spec program={leader} dark />
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="hidden justify-end lg:flex">
              <Arrow
                className={`text-bone-3 group-hover:text-ember ${hover}`}
              />
            </div>
            <ol className="lg:mt-4">
              {leader.pillars.map((pillar, index) => (
                <li
                  key={pillar}
                  className="flex items-baseline gap-4 border-b border-bone/10 py-5 first:border-t lg:py-6"
                >
                  <span className="w-20 shrink-0 font-mono text-xs text-bone-3">
                    Session {index + 1}
                  </span>
                  <span className="text-[32px] leading-none font-medium tracking-[-0.02em] sm:text-[52px]">
                    {pillar}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </article>

        <div className="grid gap-4 lg:grid-cols-3">
          {programs.map((program) => (
            <article
              key={program.name}
              className={`group relative flex flex-col rounded-2xl border border-ink/8 bg-card p-6 hover:bg-white sm:p-8 ${hover}`}
            >
              <div className="flex items-center justify-between">
                <p className="font-mono text-xs leading-4 text-ink-3">
                  {program.number}
                </p>
                <Arrow
                  className={`text-ink-3 group-hover:text-ember-deep ${hover}`}
                />
              </div>
              <h3 className="mt-4 text-2xl leading-8 font-medium tracking-[-0.01em]">
                <Link
                  href={program.href}
                  className="after:absolute after:inset-0 after:rounded-2xl"
                >
                  {program.name}
                </Link>
              </h3>
              <p className="mt-2 mb-6 text-[15px] leading-6 text-ink-2">
                {program.summary}
              </p>
              <div className="mt-auto">
                <Spec program={program} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="border-t border-ink/8">
      <div className={`${container} grid gap-12 py-24 lg:grid-cols-12 lg:py-32`}>
        <div className="lg:col-span-5">
          <SectionLabel>About Lyric Performance Group</SectionLabel>
          <h2 className="mt-6 text-[36px] leading-[1.08] font-medium tracking-[-0.02em] sm:text-[52px]">
            Built on how Navy NCOs lead
          </h2>
          <div className="mt-6 max-w-[32rem] space-y-4 text-base leading-7 text-ink-2">
            <p>
              Lyric Performance Group helps industrial organizations strengthen
              frontline leadership where the work gets done. Every engagement
              is delivered on site, tailored to the plant, and built to leave
              lasting capability, not dependence.
            </p>
            <p>
              Managing Principal Steven Wieske has more than 20 years of
              executive and operations leadership experience, with roles
              including Plant Manager and Director of Operations. His U.S. Navy
              service shaped the discipline, accountability and people
              development the programs teach.
            </p>
          </div>
          <figure className="mt-8 flex items-center gap-4">
            <Image
              src="/images/portrait.jpg"
              alt=""
              width={402}
              height={540}
              sizes="72px"
              className="h-24 w-[72px] rounded-[10px] object-cover grayscale"
            />
            <figcaption>
              <p className="text-base leading-6 font-medium">Steven Wieske</p>
              <p className="text-sm leading-5 text-ink-2">Managing Principal</p>
            </figcaption>
          </figure>
          <Link
            href="/about"
            className={`mt-8 inline-flex h-12 items-center gap-2 rounded-[10px] bg-ink px-5 text-base font-medium text-paper hover:bg-[#35302a] ${hover}`}
          >
            About the firm
            <Arrow />
          </Link>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <Image
            src="/images/navy-to-business.png"
            alt="A U.S. Navy sailor and a business leader standing back to back, a ship on one side and an office on the other"
            width={1034}
            height={343}
            sizes="(min-width: 1024px) 640px, 100vw"
            className="mb-10 w-full rounded-2xl grayscale"
          />
          <p className="text-lg leading-7 font-medium">
            Four NCO tools, adapted for the plant floor
          </p>
          <ol className="mt-6 border-t border-ink/8">
            {ncoTools.map((tool, index) => (
              <li
                key={tool.name}
                className="grid grid-cols-[32px_1fr] gap-x-4 border-b border-ink/8 py-5"
              >
                <span className="pt-1.5 font-mono text-xs leading-4 text-ink-3">
                  0{index + 1}
                </span>
                <div>
                  <p className="text-2xl leading-8 font-medium tracking-[-0.01em]">
                    {tool.name}
                  </p>
                  <p className="mt-1 text-[15px] leading-6 text-ink-2">
                    {tool.does}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Posts() {
  return (
    <section className="border-t border-ink/8">
      <div className={`${container} py-24 lg:py-32`}>
        <div className="flex items-end justify-between gap-6">
          <h2 className="text-[36px] leading-[1.08] font-medium tracking-[-0.02em] sm:text-[52px]">
            Latest posts
          </h2>
          <Link
            href="/blog"
            className={`flex h-10 items-center gap-2 text-sm font-medium text-ember-deep hover:text-ink ${hover}`}
          >
            All posts
            <Arrow />
          </Link>
        </div>
        <ul className="mt-12 border-t border-ink/8">
          {posts.map((post) => (
            <li
              key={post.href}
              className="group relative grid grid-cols-[64px_1fr_16px] items-baseline gap-x-4 border-b border-ink/8 py-6 sm:grid-cols-[96px_1fr_16px]"
            >
              <span className="font-mono text-xs leading-4 text-ink-3">
                {post.date}
              </span>
              <h3 className="max-w-[44rem] text-xl leading-7 font-medium tracking-[-0.01em] sm:text-2xl sm:leading-8">
                <Link href={post.href} className="after:absolute after:inset-0">
                  {post.title}
                </Link>
              </h3>
              <Arrow
                className={`self-center text-ink-3 group-hover:text-ember-deep ${hover}`}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="p-3">
      <div className="rounded-[20px] bg-coal px-5 pt-16 pb-8 text-bone sm:px-8 lg:pt-24">
        <div className="mx-auto grid max-w-[1296px] gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-lg leading-7 text-bone-2">
              Bring frontline leadership to your team
            </p>
            <h2 className="mt-4 text-[72px] leading-[0.9] font-medium tracking-[-0.04em] sm:text-[120px] lg:text-[160px]">
              Let’s talk
            </h2>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                href="/contact"
                className={`flex h-12 items-center gap-2 rounded-[10px] bg-ember px-5 text-base font-medium text-ink hover:bg-[#f68a42] ${hover}`}
              >
                Contact us
                <Arrow />
              </Link>
              <a
                href={contact.phoneHref}
                className={`text-base text-bone-2 tabular-nums hover:text-bone ${hover}`}
              >
                {contact.phone}
              </a>
              <a
                href={`mailto:${contact.email}`}
                className={`text-base break-all text-bone-2 hover:text-bone ${hover}`}
              >
                {contact.email}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:col-span-4 lg:col-start-9">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <p className="text-sm leading-5 text-bone-3">{column.title}</p>
                <ul className="mt-4 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className={`text-[15px] leading-5 hover:text-ember ${hover}`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-16 flex max-w-[1296px] flex-col gap-4 border-t border-bone/10 pt-6 text-sm leading-5 text-bone-3 sm:flex-row sm:items-center sm:justify-between lg:mt-24">
          <p>© 2026 Lyric Performance Group, Inc.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={`hover:text-bone ${hover}`}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <Programs />
        <About />
        <Posts />
      </main>
      <Footer />
    </>
  );
}
