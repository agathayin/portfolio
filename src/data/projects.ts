export type CaseStudy = {
  role: string;
  period?: string;
  body: string[];
  gallery: string[];
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  /** Always a local path under /images/projects so the site works standalone (and inside an iframe). */
  image: string;
  tags: string[];
  kind: "work" | "build";
  /** Local route ("/room-homepage") or a link to the old site via IO(). */
  href?: string;
  external?: boolean;
  featured?: boolean;
  /** Filter group used on /projects. */
  group: "Work" | "React/Next" | "Vanilla JS" | "Creative coding";
  /** For future company projects rendered natively at /work/[slug]. */
  caseStudy?: CaseStudy;
};

export const IO = (path: string) => `https://agathayin.github.io/${path}`;

const img = (file: string) => `/images/projects/${file}`;

export const projects: Project[] = [
  // ---- Work (case studies on the old site) ----
  {
    slug: "inventory4d",
    title: "Inventory4D",
    summary:
      "Internal inventory and order management system for 4DS: purchasing, stock, picking routes and order sync with Amazon, Walmart and Shopify.",
    image: img("inventory4d.png"),
    tags: ["MEAN", "MERN", "Node", "MongoDB", "Power BI", "App Script"],
    kind: "work",
    group: "Work",
    href: IO("inventory4d/index.html"),
    external: true,
  },
  {
    slug: "etomon",
    title: "Etomon",
    summary:
      "E-learning platform: built 10+ email templates, migrated 15+ pages from jQuery to React and fixed hundreds of front-end bugs.",
    image: img("etomon.png"),
    tags: ["React", "jQuery", "Node", "Express"],
    kind: "work",
    group: "Work",
    href: IO("etomon/index.html"),
    external: true,
  },

  // ---- New builds (routes in this repo) ----
  {
    slug: "keep-the-lights-on",
    title: "Keep the Lights On",
    summary: "2027 as a city of 365 windows: a calendar and habit tracker where every day you keep your resolution lights one up.",
    image: img("keep-the-lights-on.jpg"),
    tags: ["React", "Next.js", "TypeScript", "GSAP", "Tailwind"],
    kind: "build",
    group: "React/Next",
    href: "/keep-the-lights-on",
    featured: true,
  },
  {
    slug: "todo-animation",
    title: "Todo Animation",
    summary: "A todo list where every completed task grows a little animated world, with GSAP timelines.",
    image: img("todo-animation.png"),
    tags: ["React", "Next.js", "TypeScript", "GSAP"],
    kind: "build",
    group: "React/Next",
    href: "/todo-animation",
    featured: true,
  },
  {
    slug: "url-shortening",
    title: "URL Shortening",
    summary: "Landing page with a working link shortener, using a public API and links saved to localStorage.",
    image: img("url-shortening.png"),
    tags: ["React", "Next.js", "TypeScript", "Tailwind", "API"],
    kind: "build",
    group: "React/Next",
    href: "/url-shortening",
    featured: true,
  },
  {
    slug: "product-list-with-cart",
    title: "Product List with Cart",
    summary: "Dessert shop with an add-to-cart flow, quantity controls and an order confirmation modal.",
    image: img("product-list-with-cart.png"),
    tags: ["React", "Next.js", "TypeScript", "Sass"],
    kind: "build",
    group: "React/Next",
    href: "/product-list-with-cart",
    featured: true,
  },
  {
    slug: "room-homepage",
    title: "Room Homepage",
    summary: "Responsive furniture-store homepage with a hero slider and a mobile navigation drawer.",
    image: img("room-homepage.jpg"),
    tags: ["React", "Next.js", "TypeScript", "Tailwind"],
    kind: "build",
    group: "React/Next",
    href: "/room-homepage",
    featured: true,
  },
  {
    slug: "news-homepage",
    title: "News Homepage",
    summary: "Editorial news layout with a responsive grid and a slide-out mobile menu.",
    image: img("news-homepage.png"),
    tags: ["React", "Next.js", "Tailwind"],
    kind: "build",
    group: "React/Next",
    href: "/news-homepage",
  },
  {
    slug: "intro-section",
    title: "Intro Section with Dropdown Navigation",
    summary: "Hero section with nested dropdown menus that work on both desktop and mobile.",
    image: img("intro-section.png"),
    tags: ["React", "Next.js", "Tailwind"],
    kind: "build",
    group: "React/Next",
    href: "/intro-section-with-dropdown-navigation",
  },

  // ---- Older builds (live on agathayin.github.io) ----
  {
    slug: "space-tourism",
    title: "Space Tourism",
    summary: "Multi-page site with tabbed destination, crew and technology content loaded from JSON.",
    image: img("space-tourism.jpg"),
    tags: ["HTML", "CSS", "jQuery"],
    kind: "build",
    group: "Vanilla JS",
    href: IO("space-tourism/index.html"),
    external: true,
  },
  {
    slug: "fake-news",
    title: "Fake News Data Visualization",
    summary: "Fake news vs. fact-checking data, analyzed in JavaScript and drawn with P5.js.",
    image: img("fake-news.gif"),
    tags: ["JavaScript", "P5.js", "Data viz"],
    kind: "build",
    group: "Creative coding",
    href: IO("fake-news/index.html"),
    external: true,
    featured: true,
  },
  {
    slug: "clock",
    title: "Clock Without Hands",
    summary: "A real-time clock with no numbers and no hands: time shown as a changing scene in P5.js.",
    image: img("clock.gif"),
    tags: ["JavaScript", "P5.js"],
    kind: "build",
    group: "Creative coding",
    href: IO("clock/myCanvas/index.html"),
    external: true,
    featured: true,
  },
  {
    slug: "rock-paper-scissors",
    title: "Rock Paper Scissors",
    summary: "Browser game with score keeping, CSS shadows, grid layout and animated results.",
    image: img("rock-paper-scissors.png"),
    tags: ["JavaScript", "jQuery", "CSS"],
    kind: "build",
    group: "Vanilla JS",
    href: IO("rock-paper-scissors-master/index.html"),
    external: true,
  },
  {
    slug: "harry-potter",
    title: "Harry Potter Fanbook",
    summary: "Interactive fan site with hand-drawn illustrations animated as inline SVG.",
    image: img("harry-potter.png"),
    tags: ["JavaScript", "SVG", "Illustrator"],
    kind: "build",
    group: "Creative coding",
    href: IO("HP/index.html"),
    external: true,
  },
  {
    slug: "the-artists-forum",
    title: "The Artists Forum",
    summary: "A responsive Bootstrap redesign of a film festival's existing website.",
    image: img("the-artists-forum.png"),
    tags: ["Bootstrap", "HTML", "CSS"],
    kind: "build",
    group: "Vanilla JS",
    href: IO("theartistsforum/index.html"),
    external: true,
  },
  {
    slug: "sunnyside",
    title: "Sunnyside",
    summary: "Agency landing page laid out with Flexbox and CSS Grid, responsive from mobile up.",
    image: img("sunnyside.jpg"),
    tags: ["HTML", "CSS"],
    kind: "build",
    group: "Vanilla JS",
    href: IO("sunnyside/index.html"),
    external: true,
  },
  {
    slug: "age-calculator",
    title: "Age Calculator",
    summary: "Date input with validation that works out an exact age in years, months and days.",
    image: img("age-calculator.jpg"),
    tags: ["JavaScript", "CSS"],
    kind: "build",
    group: "Vanilla JS",
    href: IO("age-calculator-app-main/index.html"),
    external: true,
  },
  {
    slug: "pod",
    title: "Pod Request Access",
    summary: "Podcast landing page with an email request-access form and client-side validation.",
    image: img("pod.jpg"),
    tags: ["JavaScript", "CSS"],
    kind: "build",
    group: "Vanilla JS",
    href: IO("pod/index.html"),
    external: true,
  },
  {
    slug: "base-apparel",
    title: "Base Apparel Coming Soon",
    summary: "Coming-soon page with a custom email input and form validation in JavaScript.",
    image: img("base-apparel.jpg"),
    tags: ["JavaScript", "CSS"],
    kind: "build",
    group: "Vanilla JS",
    href: IO("base-apparel-coming-soon-master/index.html"),
    external: true,
  },
];

export const workProjects = projects.filter((p) => p.kind === "work");
export const featuredProjects = projects.filter((p) => p.featured);
export const projectGroups = ["Work", "React/Next", "Vanilla JS", "Creative coding"] as const;

/** Where a card should point: native case study if one exists, otherwise its href. */
export function projectLink(p: Project): { href: string; external: boolean } | null {
  if (p.caseStudy) return { href: `/work/${p.slug}`, external: false };
  if (p.href) return { href: p.href, external: !!p.external };
  return null;
}
