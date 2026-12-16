/**
 * All of the site's words and project data live in this file.
 * Edit text here; the pages pick it up automatically.
 */

export const site = {
  name: "Algonots",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://algonots.com",
  descriptor: "Product studio · India",
  description:
    "Algonots is a product studio in India that uses AI at every step. From an idea to a business that scales, we work out what’s worth doing next, make it happen fast, and stay until it pays off.",
  email: "akshaya@algonots.com",
  phone: { display: "+91 94961 38219", href: "tel:+919496138219" },
  whatsapp: "https://wa.me/919496138219",
};

export const copyright = `© ${new Date().getFullYear()} Algonots · Product studio · India`;

export const nav = [
  { key: "work", label: "Work", href: "/work" },
  { key: "engagement", label: "Engagement", href: "/engagement" },
] as const;

export type PageKey = "home" | "work" | "engagement" | "connect" | "none";

/* ------------------------------------------------------------------ Home */

export const home = {
  title: "Algonots · Product studio",
  label: "Product studio · India",
  headline: ["Build what’s actually needed.", "Then grow it into a business."],
  lead: "Starting with an idea, building your first version, taking your product to market or scaling what already works? We work out what’s worth doing next, make it happen fast, and stay until it pays off.",
  services: ["Research and strategy", "Design and build", "Launch and marketing", "Scaling"],
  primary: { label: "See the work", href: "/work" },
  secondary: { label: "Ways to work with us", href: "/engagement" },
  share: "From your first idea to a business that scales. See the work.",
};

/* --------------------------------------------------------------- Projects */

export type Status = "live" | "progress" | "delivered";
export type Tag = "platform" | "app" | "website" | "research" | "video";

export type Project = {
  id: string;
  name: string;
  status: Status;
  client?: string;
  place?: string;
  /** "Mon YYYY – Mon YYYY", or "Mon YYYY – ongoing". */
  timeline?: string;
  type?: string;
  team?: string;
  line: string;
  stat?: { value: string; label: string };
  /** The numbered "What we did" list. */
  did: string[];
  result?: string;
  link?: { href: string; text: string };
  tags: Tag[];
};

export const projects: Project[] = [
  {
    id: "xylo",
    name: "Xylo",
    status: "live",
    client: "Alaap People Forestry",
    place: "Uttarakhand",
    timeline: "Apr 2026 – ongoing",
    type: "Field operations app",
    team: "Prashant, Midhun, Abhiram",
    line: "A field operations app that keeps projects, teams and payments moving, even offline.",
    did: [
      "From the first idea to wireframes, design, development and deployment",
      "A mobile app for field agents and field supervisors",
      "A web app for admins and project managers",
      "Still with them after launch: improvements and new features",
    ],
    tags: ["app"],
  },
  {
    id: "manas",
    name: "Manas Learning",
    status: "live",
    client: "GAV Square Educational and Healthcare Solutions",
    place: "Chennai",
    timeline: "Aug 2025 – Dec 2026",
    type: "Assessment platform",
    team: "Edwin, Edwin Liby, Awin, Nandakishore, Meenakshi",
    line: "Developmental assessments for children, online: from the first screening to a booked consultation.",
    stat: { value: "29", label: "assessments live" },
    did: [
      "The website",
      "Web apps for parents and for schools",
      "An admin panel and a content system",
    ],
    link: { href: "https://www.manaslearning.com/", text: "manaslearning.com" },
    tags: ["platform"],
  },
  {
    id: "chapter1",
    name: "Chapter1",
    status: "progress",
    client: "Chapter1 EdTech",
    place: "Trivandrum",
    timeline: "Oct 2025 – ongoing",
    type: "Career guidance platform",
    team: "Nithish, Midhun, Adarsh, Abhiram",
    line: "Personality, interest and aptitude assessments that help students in Class 8 to 12 choose what comes next.",
    did: [
      "In from the start: working out what to build, then design and development",
      "Curating the assessments: 5 free, plus paid personality, interest and aptitude tests",
      "Mobile apps for iOS and Android",
      "An admin panel",
    ],
    tags: ["platform", "app"],
  },
  {
    id: "onetac",
    name: "OneTAC",
    status: "live",
    client: "FIDE and Culkey Foundation",
    place: "Karnataka",
    timeline: "Mar 2025 – Apr 2025",
    type: "Open network platform",
    team: "Abhiram, Edwin",
    line: "India's open network for tourism, arts and culture, built on the Beckn protocol.",
    did: [
      "Experience prototypes for travellers and travel guides: from the idea to a clear picture of the product to build",
      "The user flows behind them, worked out with their team",
      "The OneTAC website",
    ],
    link: { href: "https://onetac.org/", text: "onetac.org" },
    tags: ["platform", "website"],
  },
  {
    id: "bhu",
    name: "BHU Varanasi",
    status: "delivered",
    client: "Banaras Hindu University",
    place: "Varanasi",
    timeline: "2025",
    type: "Research",
    team: "Mishal, Aasish",
    line: "How travellers see Varanasi, read from social media and checked on the ground.",
    result: "Presented at the ITSA–Amity conference.",
    did: [
      "Sentiment analysis across Instagram posts, hotel reviews and Google reviews",
      "Topic modelling",
      "Image analytics",
    ],
    tags: ["research"],
  },
  {
    id: "rubix",
    name: "RubiX",
    status: "live",
    client: "RubiX World",
    place: "Bengaluru",
    timeline: "Nov 2025 – Nov 2026",
    type: "Experience and artist platforms",
    team: "VitalView AI",
    line: "Two platforms for RubiX World. One makes local experiences bookable through travel sites, hotels and corporate buyers. The other, The Stage, connects vetted performing artists with organisers, venues and event planners.",
    did: [
      "The full tech build for both platforms, with booking and payment automation",
      "The Stage: artist profiles, collaborations, and openings posted by organisers, curators and venues",
      "Product management, design and development for every role: booking desk, operations, hosts and guests",
    ],
    link: { href: "https://rubixstack.com/", text: "rubixstack.com" },
    tags: ["platform"],
  },
  {
    id: "screenhub",
    name: "ScreenHub",
    status: "live",
    client: "Animation Express",
    place: "Mumbai",
    timeline: "Nov 2024 – Mar 2025",
    type: "Mobile app",
    team: "Logidots",
    line: "A community app for creators and studios in animation, VFX, design and games: portfolios, jobs, events and learning in one place.",
    did: [
      "The UI/UX design",
      "A mobile app for creators and studios: profiles, project portfolios, posts and networking",
      "Jobs, events, community hubs and learning materials",
      "An admin panel to run it: users, events, hubs and reported content",
    ],
    link: { href: "https://www.screenhubindia.com/", text: "screenhubindia.com" },
    tags: ["app"],
  },
  {
    id: "remora",
    name: "Remora",
    status: "live",
    client: "Remora Health LLC",
    place: "Lexington, Nebraska, USA",
    timeline: "Dec 2025 – Jan 2026",
    type: "Website",
    team: "Abhiram, Edwin Liby",
    line: "Support for anyone who is pregnant or might be pregnant: a clear care guide, and a way to find trusted services nearby.",
    did: [
      "Designing the website",
      "Writing and organising the content",
      "Building and launching it",
    ],
    link: { href: "https://remorahealth.com/", text: "remorahealth.com" },
    tags: ["website"],
  },
  {
    id: "qseverse",
    name: "QSeverse",
    status: "live",
    client: "QSeVerse Knowledge Solutions",
    place: "Kochi",
    timeline: "Jun 2025 – Jul 2025",
    type: "Website",
    team: "Abhiram, Awin",
    line: "A digital passport for everything students learn.",
    did: [
      "One site for students, institutions and employers",
      "Verifiable credentials, explained without jargon",
      "Designed and built end to end",
    ],
    link: { href: "https://qseverse.com/", text: "qseverse.com" },
    tags: ["website"],
  },
  {
    id: "thinkingcode",
    name: "Thinking Code",
    status: "live",
    client: "Thinking Code Technologies Private Limited",
    place: "Kochi",
    timeline: "Aug 2025 – Oct 2025",
    type: "Website",
    team: "Aswin, Awin",
    line: "The website for a software company in New York and Kochi: what they build for enterprises, how they help founders launch products, and how their engineers work.",
    did: [
      "Designing the website",
      "Writing and organising the content",
      "Building and launching it",
    ],
    link: { href: "https://www.thinkingcode.com/", text: "thinkingcode.com" },
    tags: ["website"],
  },
  {
    id: "kamco",
    name: "KAMCO",
    status: "live",
    client: "Kerala Agro Machinery Corporation",
    place: "Kerala",
    timeline: "Nov 2024 – Jan 2025",
    type: "Website",
    team: "From µLearn: Anil, Edwin, Alan",
    line: "The website for Kerala Agro Machinery Corporation, the Government of Kerala’s farm machinery company.",
    did: [
      "Designing the website",
      "Curating the content",
      "Building and launching it",
    ],
    link: { href: "https://www.kamcoindia.com/", text: "kamcoindia.com" },
    tags: ["website"],
  },
  {
    id: "ekotel",
    name: "Ekotel",
    status: "live",
    client: "Ekotel",
    place: "Trivandrum",
    timeline: "Sep 2024 – Oct 2024",
    type: "Website",
    team: "Dia, Anil",
    line: "The website for a resort brand building eco-friendly stays from bamboo and prefabricated materials: the resorts, the idea behind them, and a way to get in touch.",
    did: [
      "Designing the website",
      "Writing and organising the content",
      "Building and launching it",
    ],
    link: { href: "https://ekotel.vercel.app/", text: "ekotel.vercel.app" },
    tags: ["website"],
  },
  {
    id: "transbuild",
    name: "TransBuild",
    status: "live",
    client: "Transbuild Dwelling Pvt. Ltd.",
    place: "Trivandrum",
    timeline: "Oct 2024 – Dec 2024",
    type: "Website",
    team: "Edwin Liby",
    line: "The website for a precast construction company: beam-and-block slabs and wall panels for builders, architects and self-builders, with a way to ask for a quote.",
    did: [
      "Designing the website",
      "Writing and organising the content",
      "Building and launching it",
    ],
    link: { href: "https://transbuild.in/", text: "transbuild.in" },
    tags: ["website"],
  },
  {
    id: "startingfive",
    name: "Starting Five",
    status: "delivered",
    client: "Starting Five Sports Management Pvt Ltd",
    place: "Trivandrum",
    timeline: "Feb 2026",
    type: "Video and design",
    team: "Abikrishna, Akshay, Ashiq, Vipin",
    line: "Videos and designs for the launch of Basketball League Kerala, a new league run by a company started by five former Kerala players.",
    did: [
      "An intro video on what the league is about",
      "Team intro videos",
      "The league’s logo reveal, and a logo reveal for each team",
      "Designs for the launch programme",
    ],
    tags: ["video"],
  },
];

export const projectCount = projects.length;
export const liveCount = projects.filter((p) => p.status === "live").length;
/** Everything finished: live or handed over. */
export const deliveredCount = projects.filter((p) => p.status !== "progress").length;
export const countLine = `${projectCount} projects · ${deliveredCount} delivered · ${liveCount} live`;
/** Shown in the home strip, in this order. */
export const nowBuilding = ["xylo", "chapter1"]
  .map((id) => projects.find((p) => p.id === id))
  .filter((p): p is Project => Boolean(p));

export const work = {
  title: "The work.",
  intro: "Products we've researched, built and launched with founders, companies, foundations and universities.",
  filterLabel: "What are you building?",
  filters: [
    { key: "all", label: "All" },
    { key: "platform", label: "Platforms" },
    { key: "app", label: "Apps" },
    { key: "website", label: "Websites" },
    { key: "research", label: "Research" },
    { key: "video", label: "Video" },
  ] as { key: "all" | Tag; label: string }[],
  didLabel: "What we did",
};

/* ------------------------------------------------------------- Engagement */

export const engagement = {
  label: "Engagement",
  title: "Three ways to work with us.",
  sub: "Pick the one that fits where you are today.",
  models: [
    {
      n: "01",
      title: "From zero",
      what: "You have an idea. We research it, work out what to build first, then design, build and launch it.",
      goodFor: "Startups, businesses, foundations and universities with something new to build.",
      how: "A two-week discovery sprint at a fixed price, then a fixed scope and price for the first version.",
    },
    {
      n: "02",
      title: "Grow it",
      what: "You have a first version, or a product that’s already live. We make it reliable, take it to market and help it scale. When you’re ready, we hand over to your own team, and help you hire one if you need to.",
      goodFor: "Founders with a prototype, and businesses or organisations with a live product to grow.",
      how: "A monthly plan, with part of the fee tied to one result we agree on.",
    },
    {
      n: "03",
      title: "Co-build",
      what: "We build the business with you as partners: the product, the launch, marketing and fundraising. We take a stake in how it does.",
      goodFor: "Founders who’ve built before, with a big idea and a small team.",
      how: "A shared stake, agreed case by case.",
    },
  ],
  cta: { text: "Not sure which fits? Tell us where you are.", label: "Start with a conversation", href: "/connect" },
};

/* ---------------------------------------------------------------- Connect */

export const connect = {
  label: "Connect",
  title: "Tell us what you’re building",
  lead: "Half an idea is enough. So is a first version, or a product that’s ready to grow. We’ll tell you what’s worth doing next.",
  note: "The first conversation is free. We reply within 24 hours.",
  directLabel: "Or reach us directly",
  form: {
    who: { label: "Who are you?", options: ["Founder", "Business", "Foundation or NGO", "University"] },
    stage: {
      label: "Where are you today?",
      options: ["Starting with an idea", "Building a first version", "Taking it to market", "Scaling what works"],
    },
    idea: { label: "What are you working on?", placeholder: "What it is, who it’s for, and what you need from us." },
    when: { label: "When do you want to start?", options: ["Now", "In 1–3 months", "Just exploring"] },
    source: { label: "How did you hear about us?", options: ["LinkedIn", "A friend or client", "Search", "Somewhere else"] },
    optional: "(optional)",
    name: "Name",
    email: "Email",
    phone: { label: "Phone or WhatsApp", placeholder: "+91 98765 43210" },
    submit: "Send",
    sending: "Sending…",
    privacy: "We’ll only use this to reply to you.",
    summary: "Almost there. Check the fields marked above.",
    errors: {
      who: "Pick the closest match.",
      stage: "Pick the closest match.",
      idea: "Tell us what you’re working on. A rough idea is fine.",
      name: "Add your name so we know who to reply to.",
      email: "Add your email so we can reply.",
      emailFormat: "That email address doesn’t look right.",
      phone: "That number doesn’t look right. Add the country code, or leave it blank.",
      send: "We couldn’t send that just now. Please email us at akshaya@algonots.com.",
    },
  },
  thanks: {
    label: "Received",
    title: (first: string) => `Thanks, ${first}.`,
    body: (email: string) => `You’ll hear from us at ${email} within 24 hours.`,
    work: "See the work",
    again: "Send another",
  },
};
