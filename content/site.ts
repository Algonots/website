/**
 * All of the site's words and project data live in this file.
 * Edit text here; the pages pick it up automatically.
 *
 * `confirm: true` marks text that still needs sign-off. It renders with a
 * brown highlight (the `.tbc` class) so it is easy to spot before launch.
 */

export const site = {
  name: "Algonots",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://algonots.com",
  descriptor: "AI-native product studio · India",
  description:
    "Algonots is an AI-native product studio in India. We help founders, foundations and universities decide what's worth building, build it with AI at every step, and grow it into something that pays.",
  email: "connect@algonots.com",
  phone: { display: "+91 94961 38219", href: "tel:+919496138219" },
};

export const copyright = `© ${new Date().getFullYear()} Algonots · AI-native product studio · India`;

export const nav = [
  { key: "work", label: "Work", href: "/work" },
  { key: "engagement", label: "Engagement", href: "/engagement" },
] as const;

export type PageKey = "home" | "work" | "engagement" | "connect" | "none";

/* ------------------------------------------------------------------ Home */

export const home = {
  label: "AI-native product studio · India",
  headline: ["Everyone has the same AI.", "Few build the right thing with it."],
  lead: "We help founders, foundations and universities decide what's worth building, build it with AI at every step, and grow it into something that pays. We're building our own products the same way.",
  services: ["Research", "Product strategy", "Architecture", "Design and build", "Launch", "Marketing", "Investor intros"],
  primary: { label: "See the work", href: "/work" },
  secondary: { label: "Ways to work with us", href: "/engagement" },
};

/* --------------------------------------------------------------- Projects */

export type Status = "live" | "progress" | "delivered";
export type Tag = "platform" | "app" | "website" | "research";

export type Project = {
  id: string;
  name: string;
  /** No write-up yet: shows "Details coming" and an "Ask about" link. */
  placeholder?: boolean;
  status?: Status;
  client?: string;
  place?: string;
  year?: string;
  type?: string;
  line?: string;
  stat?: { value: string; label: string };
  /** Heading for the `built` list. Defaults to "What's inside". */
  builtLabel?: string;
  built?: string[];
  /** Two-column "How it was built" block. */
  split?: { agents: string; people: string };
  result?: string;
  link?: { href: string; text: string };
  /** Shows an "In their words" box with a placeholder quote. */
  quoteFrom?: string;
  quote?: string;
  tags: Tag[];
};

export const projects: Project[] = [
  {
    id: "onetac",
    name: "OneTAC",
    status: "live",
    client: "Culkey Foundation",
    place: "Karnataka",
    year: "2024",
    type: "Open network platform",
    line: "India's open network for tourism, arts and culture, built on the Beckn protocol.",
    built: [
      "The website, from first idea to launch",
      "A traveller app prototype with AI-powered discovery",
      "A practitioner app prototype for artists and performers",
    ],
    result: "Launched at Bengaluru Tech Summit 2024.",
    link: { href: "https://onetac.org/", text: "onetac.org" },
    quoteFrom: "Culkey Foundation",
    tags: ["platform", "website", "app"],
  },
  {
    id: "manas",
    name: "Manas Learning",
    status: "live",
    client: "Manas Learning",
    place: "Chennai",
    year: "2026",
    type: "Assessment platform",
    line: "Developmental assessments for children, online: from the first screening to a booked consultation.",
    stat: { value: "29", label: "assessments live" },
    built: [
      "10 free and 19 paid assessments",
      "Reports generated automatically and emailed to parents",
      "Payments, consultation booking and a content system",
    ],
    quoteFrom: "Manas Learning",
    tags: ["platform"],
  },
  {
    id: "chapter1",
    name: "Chapter1",
    status: "progress",
    client: "Chapter1",
    year: "2026",
    type: "Career guidance platform",
    line: "Personality, interest and aptitude assessments that help students in Class 8 to 12 choose what comes next.",
    built: [
      "Aptitude tests at two levels, for Class 8–10 and Class 11–12",
      "Original questions, with every answer verified by code",
      "A 60-question interest test with a counsellor view",
    ],
    tags: ["platform"],
  },
  {
    id: "bhu",
    name: "BHU Varanasi",
    status: "delivered",
    client: "Banaras Hindu University",
    place: "Varanasi",
    year: "2025",
    type: "Research",
    line: "How travellers see Varanasi, read from social media and checked on the ground.",
    stat: { value: "1,262", label: "posts and reviews analysed" },
    split: {
      agents:
        "Sentiment analysis, topic modelling and image analytics across Instagram posts, hotel reviews and Google reviews.",
      people: "Interviews with 20 hotel managers on the ground, and a 261-page report for the university.",
    },
    result: "Presented at the ITSA–Amity conference.",
    tags: ["research"],
  },
  { id: "kamco", name: "KAMCO", placeholder: true, tags: [] },
  { id: "screenhub", name: "ScreenHub", placeholder: true, tags: [] },
  {
    id: "rubix",
    name: "RubiX",
    status: "progress",
    client: "RubiX World",
    place: "Bengaluru",
    year: "2026",
    type: "Experience platform",
    line: "Local experiences, made bookable. RubiX lists informal tour experiences and sells them through travel sites, hotels and corporate buyers.",
    builtLabel: "Our part",
    built: [
      "Product management for booking and payment automation",
      "Spec reviews and a developer-ready backlog",
      "An interactive prototype for every role: booking desk, operations, hosts and guests",
    ],
    tags: ["platform"],
  },
  { id: "remora", name: "Remora", placeholder: true, tags: [] },
  {
    id: "xylo",
    name: "Xylo",
    status: "live",
    year: "2026",
    type: "Field operations app",
    line: "A field operations app that keeps projects, teams and payments moving, even offline.",
    built: [
      "Onboarding mapped to India's Local Government Directory",
      "Projects, milestones, tasks and check-ins",
      "Payment requests and manager dashboards",
    ],
    result: "Live, and we're still building it with them.",
    quoteFrom: "Kanika, Xylo",
    tags: ["app"],
  },
  {
    id: "qseverse",
    name: "QSeverse",
    status: "live",
    client: "QSeVerse Knowledge Solutions",
    type: "Website",
    line: "A digital passport for everything students learn.",
    built: [
      "One site for students, institutions and employers",
      "Verifiable credentials, explained without jargon",
      "Designed and built end to end",
    ],
    link: { href: "https://qseverse.com/", text: "qseverse.com" },
    tags: ["website"],
  },
  { id: "thinkingcode", name: "Thinking Code", placeholder: true, tags: [] },
  { id: "ekotel", name: "Ekotel", placeholder: true, tags: [] },
  { id: "transbuild", name: "TransBuild", placeholder: true, tags: [] },
];

export const projectCount = projects.length;
export const liveCount = projects.filter((p) => p.status === "live").length;
export const nowBuilding = projects.filter((p) => p.status === "progress");

export const work = {
  title: "The work.",
  intro: "Products we've built with founders, foundations and universities.",
  filterLabel: "What are you building?",
  filters: [
    { key: "all", label: "All" },
    { key: "platform", label: "Platforms" },
    { key: "app", label: "Apps" },
    { key: "website", label: "Websites" },
    { key: "research", label: "Research" },
  ] as { key: "all" | Tag; label: string }[],
  placeholderText: "We're writing this one up. Ask us about it in the meantime.",
  quotePlaceholder: "Client quote coming.",
};

/* ------------------------------------------------------------- Engagement */

export type Rich = { text: string; href?: string; confirm?: boolean };

export const engagement = {
  label: "Engagement",
  title: "Three ways to build with us.",
  sub: "Pick the one that matches where your product is today.",
  models: [
    {
      n: "01",
      title: "From zero",
      what: "You have an idea. We research it, decide what to build first, design and build it, and launch it.",
      goodFor: { text: "A new website, app or platform." } as Rich,
      how: { text: "One agreed scope and price for the first version." } as Rich,
      example: { text: "Manas Learning", href: "/work/manas" } as Rich,
    },
    {
      n: "02",
      title: "Grow it",
      what: "Your product is live. We keep it healthy, find what users need next, and help it earn.",
      goodFor: { text: "Products already in use." } as Rich,
      how: { text: "A monthly plan. New work is agreed with you before it starts." } as Rich,
      example: { text: "Xylo", href: "/work/xylo" } as Rich,
    },
    {
      n: "03",
      title: "Co-build",
      what: "We build the business with you as partners: the product, the launch, marketing and investors. We take a stake in how it does.",
      goodFor: { text: "Founders with a big idea and a small team." } as Rich,
      how: { text: "A shared stake, agreed case by case.", confirm: true } as Rich,
      example: { text: "Saathi Care", confirm: true } as Rich,
    },
  ],
  cta: { text: "Not sure which fits? Tell us where you are.", label: "Start with a conversation", href: "/connect" },
};

/* ---------------------------------------------------------------- Connect */

export const connect = {
  label: "Connect",
  title: "Tell us what you're building",
  lead: "Half an idea is enough. We'll shape the first version with you.",
  note: { text: "The first conversation is free. So is the filter coffee.", confirm: true } as Rich,
  directLabel: "Or reach us directly",
  form: {
    idea: { label: "What do you want to build?", placeholder: "What it is, who it's for, and where you are with it." },
    who: { label: "Who are you?", options: ["Founder", "Foundation or NGO", "University", "Company"] },
    stage: { label: "Where is your product today?", options: ["Just an idea", "Being built", "Live", "Not sure"] },
    when: { label: "When do you want to start?", options: ["Now", "In 1–3 months", "Just exploring"] },
    source: {
      label: "How did you hear about us?",
      optional: "(optional)",
      options: ["LinkedIn", "A friend or client", "Search", "Somewhere else"],
    },
    name: "Name",
    email: "Email",
    submit: "Send",
    sending: "Sending…",
    errors: {
      idea: "Tell us what you want to build. A rough idea is fine.",
      name: "Add your name so we know who to reply to.",
      email: "Add a valid email address.",
      send: "We couldn't send that just now. Please email us at connect@algonots.com.",
    },
  },
  thanks: {
    label: "Received",
    title: (first: string) => `Thanks, ${first}.`,
    body: (email: string) => `You'll hear from us at ${email} soon.`,
    again: "Send another",
  },
};
