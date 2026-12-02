// Home page content. Program facts come from the curriculum blueprints,
// not from the old site, which is out of date against them.

export const contact = {
  phone: "262-212-8742",
  phoneHref: "tel:+12622128742",
  email: "stevenw@lyricperformancegroupinc.com",
};

export const navLinks = [
  { label: "About", href: "/about" },
  { label: "Frontline 360", href: "/frontline-360" },
  { label: "Programs", href: "#programs" },
  { label: "Blog", href: "/blog" },
];

export const facts = [
  "On site, at your plant",
  "Three-hour sessions, a week apart",
  "Field assignments on your own shift",
  "Follow-up at Day 30",
];

// The start-of-shift huddle from Frontline Leader, Session 3.
export const huddle = ["Safety", "Results", "Plan", "Problems", "Recognition"];

export type Program = {
  number: string;
  name: string;
  href: string;
  summary: string;
  audience: string;
  format: string;
  leavesWith: string;
};

export const leader: Program & { pillars: string[] } = {
  number: "01",
  name: "Frontline Leader",
  href: "/frontline-leader",
  summary:
    "Turns a new supervisor into a leader who leads themselves first, then their people, then the mission.",
  audience: "New supervisors and leads",
  format: "3 sessions × 3 hours",
  leavesWith: "30-Day Action Plan",
  pillars: ["Lead yourself", "Lead people", "Lead the mission"],
};

export const programs: Program[] = [
  {
    number: "02",
    name: "Frontline Manager",
    href: "/frontline-manager",
    summary:
      "For the supervisor who now owns an area’s results, leads through other leaders and trains their own relief.",
    audience: "Newly promoted managers",
    format: "6 sessions × 3 hours",
    leavesWith: "Manager Portfolio and 90-Day Plan",
  },
  {
    number: "03",
    name: "Frontline Safety",
    href: "/frontline-safety",
    summary:
      "Who owns what on safety at each level, how concerns move up and decisions come back down, and the meeting rhythm that keeps it going.",
    audience: "Leads, managers, safety staff and executives, together",
    format: "3 sessions × 3 hours",
    leavesWith: "Safety Cadence Plan for the site",
  },
  {
    number: "04",
    name: "Frontline Performance",
    href: "/frontline-performance",
    summary:
      "Teaches leads and managers to lead with the numbers the plant already tracks: read them, see problems coming and act.",
    audience: "A manager and the leads who report to them",
    format: "4 sessions × 3 hours, in three tiers",
    leavesWith: "Board Playbook",
  },
];

// Four NCO tools adapted for manufacturing in Frontline Leader.
export const ncoTools = [
  {
    name: "Commander’s Intent",
    does: "The purpose and what done right looks like, so people can adapt",
  },
  {
    name: "Brief-back",
    does: "The listener explains the task back before starting",
  },
  {
    name: "Watch turnover",
    does: "The off-going leader owns the shift until the oncoming leader confirms",
  },
  {
    name: "After Action Review",
    does: "Four questions to learn from any shift or event, without blame",
  },
];

export const posts = [
  {
    title: "The Leadership Gap Starts at the Point of Execution",
    date: "Nov 17",
    href: "/post/the-leadership-gap-starts-at-the-point-of-execution",
  },
  {
    title: "Who Is Training the Frontline Leader?",
    date: "Nov 17",
    href: "/post/who-is-training-the-frontline-leader",
  },
  {
    title:
      "Executive Coaching for the Few, Practical Leadership Support for the Many",
    date: "Nov 17",
    href: "/post/executive-coaching-for-the-fewpractical-leadership-support-for-the-many",
  },
];

export const footerColumns = [
  {
    title: "Programs",
    links: [
      { label: "Frontline Leader", href: "/frontline-leader" },
      { label: "Frontline Manager", href: "/frontline-manager" },
      { label: "Frontline Safety", href: "/frontline-safety" },
      { label: "Frontline Performance", href: "/frontline-performance" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "What is Frontline 360?", href: "/frontline-360" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Accessibility Statement", href: "/accessibility-statement" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];
