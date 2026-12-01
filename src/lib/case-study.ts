// Case-study content. OneIELTS is from the Figma "Project detail (OneIELTS)"
// frame; OnePTE is from Dip's OnePTE case study file ("Case study v2").
// Text in [square brackets] is placeholder copy in the design, kept as-is.

type Figure = { src: string; alt: string; width: number; height: number; caption?: string };

export type CaseStudy = {
  eyebrow: string;
  title: string;
  lead: string;
  meta: { label: string; value: string }[];
  hero: string;
  /** Full case study hosted elsewhere (e.g. Behance). The hero button opens it in a new tab. */
  fullCaseStudyUrl?: string;
  glance: { value: string; label: string }[];
  challenge: {
    caption: string;
    title: string;
    paragraphs: string[];
    goalTitle: string;
    goal: string;
    figure?: Figure;
  };
  role: { caption: string; title: string; text: string; badges: string[] };
  process: { title: string; intro: string; steps: { number: string; title: string; description: string }[] };
  insights: {
    caption: string;
    title: string;
    text: string;
    cards: { number: string; title: string; description: string }[];
    statement?: { title: string; text: string };
  };
  decisions: {
    caption: string;
    items: { number: string; title: string; text: string; image: string; alt?: string }[];
  };
  results: {
    title: string;
    intro: string;
    stats: { value: string; label: string }[];
    figure?: Figure;
    note?: { title: string; text: string };
    quote?: string;
    quoteName?: string;
    quoteRole?: string;
    quoteInitials?: string;
  };
  lessons: { caption: string; title: string; items: { title: string; text: string }[] };
};

const oneielts: CaseStudy = {
  eyebrow: "Case study  ·  Ed-tech  ·  Web and mobile",
  title: "OneIELTS Web & Mobile Application",
  lead: "How I led a design system that turned a fast-growing IELTS prep app into one calm, consistent product across web and mobile.",
  meta: [
    { label: "Role", value: "Lead product designer" },
    { label: "Team", value: "4 designers, 6 developers" },
    { label: "Timeline", value: "Jan 2024 to Apr 2026" },
    { label: "Platforms", value: "Web, iOS and Android" },
    { label: "Tools", value: "Figma, FigJam" },
  ],
  hero: "/images/projects/oneielts/hero.png",
  glance: [
    { value: "[40%]", label: "Less time to design a new screen" },
    { value: "[120+]", label: "Reusable components in one shared library" },
    { value: "[2]", label: "Platforms sharing one design language" },
  ],
  challenge: {
    caption: "01  ·  The challenge",
    title: "One product that felt like three different apps.",
    paragraphs: [
      "OneIELTS helps students get ready for the IELTS test with lessons, practice questions, mock tests and feedback. As the product grew, new features were designed quickly, by different people, for different platforms.",
      "Buttons, colors and spacing changed from screen to screen. Learners told us the app felt [confusing and hard to trust]. Developers rebuilt the same parts again and again, which slowed down every release.",
    ],
    goalTitle: "The goal",
    goal: "Make OneIELTS feel like one calm, consistent product, and help the team design and build new features faster.",
  },
  role: {
    caption: "02  ·  My role",
    title: "Leading the design, and the designers.",
    text: "I led a product design team of 4 and owned the design system from start to finish. I planned the work, set the design direction, reviewed every screen and worked closely with the engineering lead to make sure the system could actually be built.",
    badges: [
      "Design direction",
      "Design system",
      "User research",
      "Team leadership",
      "Developer handoff",
    ],
  },
  process: {
    title: "How I approached it",
    intro: "Four steps, from a messy product to a shared system the whole team uses.",
    steps: [
      {
        number: "01",
        title: "Audit",
        description:
          "I collected every screen and listed every button, color and text style. We found [14 button styles] and [30+ text sizes].",
      },
      {
        number: "02",
        title: "Listen",
        description:
          "I talked to [8 learners] and our developers to find where the inconsistency hurt the most.",
      },
      {
        number: "03",
        title: "Build",
        description:
          "We built tokens first, then components, then page templates, testing each one inside real screens.",
      },
      {
        number: "04",
        title: "Roll out",
        description:
          "We moved screens to the new system one feature at a time, so releases never had to stop.",
      },
    ],
  },
  insights: {
    caption: "03  ·  What we learned",
    title: "What learners and developers told us.",
    text: "Talking to people early changed what we built first. Three things stood out.",
    cards: [
      {
        number: "Insight 1",
        title: "Students study in short bursts",
        description:
          "Most sessions happened on phones, in [10 to 15 minute] breaks. Screens had to be quick to scan.",
      },
      {
        number: "Insight 2",
        title: "Inconsistency felt like bugs",
        description:
          "When the same action looked different on two screens, learners thought something was broken.",
      },
      {
        number: "Insight 3",
        title: "Developers wanted fewer one-offs",
        description: "Every new screen meant new code. A shared library would save them time too.",
      },
    ],
  },
  decisions: {
    caption: "04  ·  Key design decisions",
    items: [
      {
        number: "Decision 1",
        title: "Tokens before components",
        text: "We started with color, type and spacing tokens, so every component shares the same base. Changing a brand color now means changing one value, not 200 screens.",
        image: "/images/projects/oneielts/decision-1.png",
      },
      {
        number: "Decision 2",
        title: "One component, two platforms",
        text: "Each component has a web and a mobile version with the same name and behavior. Designers and developers now talk about the same \"primary button\", whatever the screen size.",
        image: "/images/projects/oneielts/decision-2.png",
      },
      {
        number: "Decision 3",
        title: "Calm screens for stressed learners",
        text: "Test prep is stressful. We used more white space, fewer colors and clear progress steps, so learners always know where they are and what comes next.",
        image: "/images/projects/oneielts/decision-3.png",
      },
    ],
  },
  results: {
    title: "The results",
    intro:
      "What changed after the new system rolled out. [Add real numbers here. Even rough ones make a case study stronger.]",
    stats: [
      { value: "[2x]", label: "Faster handoff from design to development" },
      { value: "[25%]", label: "Fewer design-related bugs reported" },
      { value: "[4.6]", label: "App store rating, up from [4.1]" },
    ],
    quote:
      "\"[Quote from your PM or engineering lead about how the design system changed the way the team works.]\"",
    quoteName: "[Full name]",
    quoteRole: "[Role], OneIELTS",
    quoteInitials: "FN",
  },
  lessons: {
    caption: "05  ·  Looking back",
    title: "What I’d do again, and what I’d change.",
    items: [
      {
        title: "Bring developers in early.",
        text: "The system worked because engineers helped shape it from week one, not after the designs were done.",
      },
      {
        title: "Show, don’t tell.",
        text: "A simple before and after screen convinced people faster than any document I wrote.",
      },
      {
        title: "Write docs as you go.",
        text: "Next time I’d document each component the day it ships, not at the end of the project.",
      },
    ],
  },
};

const onepte: CaseStudy = {
  eyebrow: "Case study  ·  Ed-tech  ·  Mobile app  ·  400k+ real users",
  title: "OnePTE: a data-driven Home redesign",
  lead: "OnePTE is a mobile app that helps students prepare for the PTE Academic and PTE UKVI exams. This project focused on the Home screen, the first thing every learner sees, and turned drop-off into practice.",
  meta: [
    { label: "Role", value: "Product Designer, Design Lead" },
    { label: "Team", value: "Design team, mobile app developer" },
    { label: "Timeline", value: "30 days of design (8 Jun to 8 Jul), then launch and live tracking" },
    { label: "Platform", value: "Mobile app" },
    { label: "Tools", value: "Figma, Google Analytics, Google Play Console, Microsoft Clarity" },
  ],
  hero: "/images/projects/onepte/hero.jpg",
  fullCaseStudyUrl: "https://www.behance.net/gallery/259036857/A-Real-EdTech-Redesign-Case-Study-OnePTE",
  glance: [
    { value: "400k+", label: "Real users on the OnePTE app" },
    { value: "59% → 20%", label: "Drop-off from Home to practice" },
    { value: "2x", label: "More users reach practice (41% to 80%)" },
  ],
  challenge: {
    caption: "01  ·  The problem",
    title: "More than half of users never started practicing.",
    paragraphs: [
      "In the last 30 days, 59% of users left the app moving from Home to the practice test. More than half never started practicing, which lowered engagement and the chance they would come back.",
      "A UX audit of the old Home screen showed why. A promo banner that never changed sat on top, the search bar was below the minimum tap size, Practice looked like every other section, and Guides and Community pulled attention away from the core task.",
    ],
    goalTitle: "The goal",
    goal: "Get more users from Home into practice and give them a reason to come back. Main metric: the share of users who move from Home to a practice question.",
    figure: {
      src: "/images/projects/onepte/funnel-before.jpg",
      alt: "Google Analytics path from Home to practice before the redesign, showing most users leaving before practice.",
      width: 2000,
      height: 1003,
      caption: "Mobile traffic from Home to practice before the redesign (Google Analytics)",
    },
  },
  role: {
    caption: "02  ·  My role",
    title: "Product designer and design lead, from audit to live tracking.",
    text: "I owned the redesign end to end: auditing the old Home, reading analytics and user feedback, framing the problem, designing the new screens and design system, and handing off to the developer. After launch I tracked heatmaps and the funnel to check the result.",
    badges: [
      "UX audit",
      "Analytics and feedback review",
      "Problem framing",
      "UI design",
      "Design system",
      "Prototyping",
      "Developer handoff",
      "Post-launch tracking",
    ],
  },
  process: {
    title: "How I approached it",
    intro: "I followed the five stages of Design Thinking, split across two phases in 30 days, and tested every layout idea against them.",
    steps: [
      { number: "01", title: "Empathize", description: "Read Play Store reviews and support tickets to hear users." },
      { number: "02", title: "Define", description: "Analytics funnel, UX audit and one clear problem statement." },
      { number: "03", title: "Ideate", description: "Three design principles and five Home explorations." },
      { number: "04", title: "Prototype", description: "High-fidelity screens built on a token-based design system." },
      { number: "05", title: "Test", description: "Launched to real users, then tracked heatmaps and analytics." },
    ],
  },
  insights: {
    caption: "03  ·  Key insights",
    title: "What the data and users told us.",
    text: "Analytics, the UX audit and user feedback all pointed in the same direction. Here’s what we learned before designing anything.",
    cards: [
      {
        number: "Insight 1",
        title: "Practice is hard to reach",
        description:
          "59% of users dropped off between Home and the practice test. Practice sat below a banner and a search bar, and looked like every other section.",
      },
      {
        number: "Insight 2",
        title: "Home tries to do too much",
        description:
          "Seven sections compete for attention. Guides repeat the practice module names and Community isn’t a core task, so users can’t tell where to start.",
      },
      {
        number: "Insight 3",
        title: "No reason to come back",
        description:
          "The top banner always showed the same promotion. Users saw nothing about their own progress, target score or exam date.",
      },
      {
        number: "Insight 4",
        title: "Bugs break trust",
        description:
          "Reviews and support tickets point to mock tests that won’t start, recordings that get cut off and a submit button blocked by the phone’s back gesture.",
      },
    ],
    statement: {
      title: "Problem statement",
      text: "How might we help PTE learners start practicing within seconds of opening the app, and give them a clear reason to come back every day?",
    },
  },
  decisions: {
    caption: "04  ·  The solution",
    items: [
      {
        number: "Decision 1",
        title: "Progress first, practice one tap away",
        text: "A readiness card replaces the static banner: readiness score, target score, days left and streak, the moment users open the app. Practice moved right under it with four colour-coded skill cards, so starting a practice takes one tap. The search bar grew to 52pt, above the minimum tap target on both platforms.",
        image: "/images/projects/onepte/decision-1.jpg",
        alt: "New OnePTE Home screen with notes on the readiness card, search bar, practice and mock tests.",
      },
      {
        number: "Decision 2",
        title: "Fewer sections, clearer priorities",
        text: "Guides and Community came off Home so nothing competes with Practice. Mock Tests kept their structure with refreshed icons, a Tips and Tricks carousel sits below, and course cards now show rating, band score and a full-width See Details button. The Study and Profile tabs became Progress and Account.",
        image: "/images/projects/onepte/decision-2.jpg",
        alt: "Old and new OnePTE Home screens side by side.",
      },
      {
        number: "Decision 3",
        title: "A small design system, ready for Dark mode",
        text: "To keep the redesign consistent, I set up 33 primitive colours and 61 semantic tokens with Light and Dark values, Roboto type styles and reusable components like the analytic card, section cards and course card. The same card works in both themes.",
        image: "/images/projects/onepte/decision-3.jpg",
        alt: "OnePTE colour palette: primary shades, skill colours, grayscale and semantic colours.",
      },
    ],
  },
  results: {
    title: "The impact",
    intro: "Comparing results from 7 days and 15 days after launch with the numbers before the redesign.",
    stats: [
      { value: "20%", label: "Home to practice drop-off, down from 59%" },
      { value: "80%", label: "Users who reach practice, up from 41%" },
      { value: "2x", label: "More users starting a practice question" },
    ],
    figure: {
      src: "/images/projects/onepte/impact.jpg",
      alt: "Heatmaps of the new Home 7 and 15 days after launch, and the Home to practice funnel in Google Analytics.",
      width: 2000,
      height: 1081,
      caption: "Heatmaps 7 and 15 days after launch, and the Home to practice funnel (Google Analytics)",
    },
    note: {
      title: "What changed in the live version",
      text: "The app shipped with a few small changes from the design. The skills now follow the real PTE exam order, starting with Speaking. The Discover tab moved before Progress to give new content more visibility. And the subscription offer stays at the bottom of Home, so free users still see it without it getting in the way of practice.",
    },
  },
  lessons: {
    caption: "05  ·  What I learned",
    title: "Takeaways from the OnePTE redesign.",
    items: [
      {
        title: "Data before opinions.",
        text: "Google Analytics showed exactly where users dropped off. That turned “the home feels busy” into a clear problem we could measure.",
      },
      {
        title: "Remove before you add.",
        text: "Taking Guides and Community off Home did more for focus than adding any new feature.",
      },
      {
        title: "Design can’t fix everything.",
        text: "Many reviews were about bugs and billing. Sharing them with engineering and support mattered as much as the redesign.",
      },
    ],
  },
};

/** Projects with their own written case study. Others show the OneIELTS template for now. */
export const caseStudies: Record<string, CaseStudy> = { oneielts, onepte };

export function getCaseStudy(slug: string): { study: CaseStudy; own: boolean } {
  const own = slug in caseStudies;
  return { study: caseStudies[slug] ?? oneielts, own };
}
