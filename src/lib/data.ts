// Placeholder content taken from the Figma Home frame. Moves to MDX later.

export const site = {
  name: "Dip Singha",
  email: "dipsingha2@gmail.com",
  nav: [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "How I work", href: "/how-i-work" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
  ],
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/", icon: "/images/icons/instagram.svg" },
    { label: "Dribbble", href: "https://dribbble.com/", icon: "/images/icons/dribbble.svg" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/dipsingha360", icon: "/images/icons/linkedin.svg" },
    { label: "Behance", href: "https://www.behance.net/", icon: "/images/icons/dribbble.svg" },
    { label: "Email", href: "mailto:dipsingha2@gmail.com", icon: "/images/icons/mail.svg" },
  ],
};

// The prototype designs ONE project detail page, and every project card opens
// it, so all project addresses currently show the same content. Search engines
// are pointed at the main one (canonical links and the sitemap) until each
// project has its own content.
export const primaryDetail = {
  project: "oneielts",
  article: "graphic-to-product-design",
} as const;

export const projectFilters = [
  "All",
  "Product Design",
  "Design Systems",
  "Branding",
  "Website Design",
] as const;
export type ProjectFilter = (typeof projectFilters)[number];

type Project = {
  slug: string;
  title: string;
  tags: string;
  image: string;
  categories: Exclude<ProjectFilter, "All">[];
  /** Placeholder project, kept for later but not shown anywhere on the site. */
  hidden?: boolean;
};

const allProjects: Project[] = [
  {
    slug: "onepte",
    title: "OnePTE: Data-Driven Home Redesign",
    tags: "UX Audit · Mobile App · 400k+ Users",
    image: "/images/projects/onepte/card.jpg",
    categories: ["Product Design"],
  },
  {
    slug: "oneielts-pricing",
    title: "OneIELTS: Pricing Page Redesign",
    tags: "Pricing & Checkout · Responsive Web · EdTech",
    image: "/images/projects/oneielts-pricing/card.jpg",
    categories: ["Product Design"],
  },
  {
    slug: "oneielts",
    title: "OneIELTS Web & Mobile Application",
    tags: "Design System · Web & Mobile App",
    image: "/images/home/project-designora.png",
    categories: ["Design Systems", "Product Design"],
    hidden: true,
  },
  {
    slug: "steady",
    title: "Steady: A Steady Salary for Freelancers",
    tags: "Fintech · iOS App · 90 Screens",
    image: "/images/projects/steady/card.jpg",
    categories: ["Product Design"],
  },
  {
    slug: "calldoc",
    title: "CallDoc Web & Mobile Application",
    tags: "Design System · Web & Mobile App",
    image: "/images/home/project-creativox.png",
    categories: ["Design Systems", "Product Design"],
    hidden: true,
  },
  {
    slug: "webilon",
    title: "[Project name]",
    tags: "Branding · Visual Identity",
    image: "/images/projects/webilon.png",
    categories: ["Branding"],
    hidden: true,
  },
  {
    slug: "monerva",
    title: "[Project name]",
    tags: "Website Design · Webflow",
    image: "/images/projects/monerva.png",
    categories: ["Website Design"],
    hidden: true,
  },
  {
    slug: "graphora",
    title: "[Project name]",
    tags: "Product Design · Web App",
    image: "/images/projects/graphora.png",
    categories: ["Product Design"],
    hidden: true,
  },
];

/** Projects shown on the site (Home, Work, case-study pages, sitemap). */
export const projects = allProjects.filter((p) => !p.hidden);


export const reviews = {
  rows: [
    {
      text: "[Real review goes here. 30 to 50 words on what Dip worked on, what improved because of it, and what working with him was like.]",
      name: "[Full name]",
      role: "[Role], [Company]",
      avatar: null as string | null,
      initials: "FN",
      video: "/images/home/video-0.png",
    },
    {
      text: "[Real review goes here. 30 to 50 words on what Dip worked on, what improved because of it, and what working with him was like.]",
      name: "[Full name]",
      role: "[Role], [Company]",
      avatar: "/images/home/avatar-rayyan-jackson.png" as string | null,
      initials: "RJ",
      video: "/images/home/video-1.png",
    },
  ],
};

export const faqs = [
  {
    q: "Are you open to full-time roles?",
    a: "Yes. I’m open to full-time product design roles with remote teams anywhere in the world. I also take on a small number of freelance projects at a time.",
  },
  { q: "Can you work with our wireframes or existing designs?", a: "" },
  { q: "What happens after I approve the design?", a: "" },
  { q: "Do you charge for extra revisions?", a: "" },
  { q: "I run an agency. Can I outsource work to you?", a: "" },
  { q: "What do you need from me to get started?", a: "" },
];

export const blogFilters = [
  "All",
  "Product Design",
  "Design Systems",
  "UX Writing",
  "Leadership",
  "Career",
  "AI & UX",
] as const;
export type BlogFilter = (typeof blogFilters)[number];

export const articles: {
  slug: string;
  date: string;
  readTime: string;
  title: string;
  summary: string;
  image: string;
  category: Exclude<BlogFilter, "All">;
}[] = [
  {
    slug: "ai-ux-patterns",
    date: "Nov 14, 2026",
    readTime: "3 min read",
    title: "AI UX in 2026: five patterns every product team needs",
    summary:
      "Checkpoints, undo, honest uncertainty, helpful errors and structure. How to make AI features clear, safe and easy to correct.",
    image: "/images/blog/ai-ux-patterns-card.png",
    category: "AI & UX",
  },
  {
    slug: "ai-design-job-market",
    date: "Nov 13, 2026",
    readTime: "3 min read",
    title: "What AI changed in the design job market, and what it didn’t",
    summary:
      "What 2026 surveys and job data say about hiring, exposed tasks and the skills that are growing in value.",
    image: "/images/blog/ai-design-job-market-card.png",
    category: "Career",
  },
  {
    slug: "ai-design-workflow",
    date: "Nov 13, 2026",
    readTime: "3 min read",
    title: "How I design with AI: my workflow, step by step",
    summary:
      "Where AI helps me move faster, where I stop and decide, and how my team keeps quality high.",
    image: "/images/blog/ai-design-workflow-card.png",
    category: "AI & UX",
  },
  {
    slug: "graphic-to-product-design",
    date: "Nov 12, 2026",
    readTime: "6 min read",
    title: "From graphic design to product design: what changed for me",
    summary:
      "The skills that carried over, the ones I had to learn from scratch, and what I’d tell anyone making the same switch.",
    image: "/images/blog/graphic-to-product-design-card.png",
    category: "Career",
  },
  {
    slug: "design-system-from-scratch",
    date: "Oct 28, 2026",
    readTime: "3 min read",
    title: "Building a design system from scratch",
    summary:
      "How I planned, named and documented components so our team could design faster every day.",
    image: "/images/blog/design-system-from-scratch-card.png",
    category: "Design Systems",
  },
  {
    slug: "leading-a-design-team",
    date: "Oct 9, 2026",
    readTime: "3 min read",
    title: "What I learned leading a team of 4 designers",
    summary:
      "Giving feedback, sharing work fairly and keeping quality high without becoming a bottleneck.",
    image: "/images/blog/leading-a-design-team-card.png",
    category: "Leadership",
  },
  {
    slug: "ux-copy-as-a-designer",
    date: "Sep 24, 2026",
    readTime: "2 min read",
    title: "Writing UX copy as a designer",
    summary:
      "The simple rules I use for buttons, errors and empty states so screens are easier to use.",
    image: "/images/blog/ux-copy-as-a-designer-card.png",
    category: "UX Writing",
  },
  {
    slug: "usability-test-in-one-afternoon",
    date: "Sep 10, 2026",
    readTime: "2 min read",
    title: "How I run a usability test in one afternoon",
    summary:
      "A light way to test with 5 people, find the biggest problems and fix them before launch.",
    image: "/images/blog/usability-test-in-one-afternoon-card.png",
    category: "Product Design",
  },
  {
    slug: "designing-ed-tech-for-test-takers",
    date: "Aug 27, 2026",
    readTime: "2 min read",
    title: "Designing ed-tech apps for test takers",
    summary:
      "What I learned designing for students who are stressed, short on time and mostly on their phones.",
    image: "/images/blog/designing-ed-tech-for-test-takers-card.png",
    category: "Product Design",
  },
  {
    slug: "naming-components",
    date: "Aug 12, 2026",
    readTime: "2 min read",
    title: "Naming components so your team can find them",
    summary:
      "A naming system for Figma components that designers and developers both understand.",
    image: "/images/blog/naming-components-card.png",
    category: "Design Systems",
  },
];
