// Case-study content. OneIELTS is from the Figma "Project detail (OneIELTS)"
// frame; OnePTE is from Dip's OnePTE case study file ("Case study v2");
// Steady is from the Fintech file ("Steady · Case study v2"); the OneIELTS
// pricing page is from the OneIELTS file ("OneIELTS Pricing Page / Case Study").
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
  /** Live product page. The hero button opens it in a new tab. */
  liveUrl?: string;
  /** Text for the live link button. Defaults to "View live website". */
  liveLabel?: string;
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
  process: {
    title: string;
    intro: string;
    steps: { number: string; title: string; description: string }[];
    figure?: Figure;
  };
  insights: {
    caption: string;
    title: string;
    text: string;
    cards: { number: string; title: string; description: string }[];
    statement?: { title: string; text: string };
    figure?: Figure;
  };
  decisions: {
    caption: string;
    items: { number: string; title: string; text: string; image: string; alt?: string }[];
    /** Full-width images after the decisions (mobile screens, before and after). */
    figures?: Figure[];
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
  liveUrl: "https://play.google.com/store/apps/details?id=com.one.pte_exam_practice&hl=en",
  liveLabel: "Live app",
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

const oneieltsPricing: CaseStudy = {
  eyebrow: "Case study  ·  Ed-tech  ·  Pricing and checkout  ·  Responsive web",
  title: "OneIELTS: a pricing page redesign",
  lead: "Making the VIP pricing page easier to read and easier to trust. The VIP plan is sold from this page. The old version was hard to read and gave little reason to trust it, so I redesigned the page, its checkout and the mobile layout.",
  meta: [
    { label: "Role", value: "Lead UI/UX Designer" },
    { label: "Product", value: "OneIELTS (Web)" },
    { label: "Scope", value: "Pricing page, checkout, mobile, components" },
    { label: "Year", value: "2026" },
    { label: "Tool", value: "Figma" },
  ],
  hero: "/images/projects/oneielts-pricing/hero.jpg",
  liveUrl: "https://oneielts.com/pricing",
  glance: [
    { value: "4", label: "Key changes to the pricing page" },
    { value: "3", label: "Plans, each with its own feature list" },
    { value: "#1", label: "Buy Plan is the most clicked spot on the live page" },
  ],
  challenge: {
    caption: "01  ·  The problem",
    title: "The old page made learners work too hard.",
    paragraphs: [
      "OneIELTS sells its VIP plan from the pricing page. Learners had to do the math to compare plans: prices were shown per month, not what they actually pay, and one shared benefit list made every plan look the same.",
      "There was also little reason to trust the page. It had no rating, no reviews and no payment methods, and it ended with no way back to a plan.",
    ],
    goalTitle: "The goal",
    goal: "Help learners pick a plan without doing the math, and give them reasons to trust it before they pay.",
  },
  role: {
    caption: "02  ·  My role",
    title: "Lead UI/UX designer, from audit to live heatmaps.",
    text: "I audited the old page, explored layouts, designed the new desktop and mobile pages, the checkout and the components behind them, then checked how learners use the live page with click heatmaps.",
    badges: [
      "UX audit",
      "Layout exploration",
      "UI design",
      "Pricing and checkout",
      "Responsive web",
      "Components",
      "Heatmap analysis",
    ],
  },
  process: {
    title: "How I approached it",
    intro: "A short project focused on one page that sells the product, so every step aimed at a clearer decision.",
    steps: [
      { number: "01", title: "Audit", description: "Reviewed the old pricing page and its checkout as a new learner." },
      { number: "02", title: "Define", description: "Named four problems: prices, sameness, trust and the missing ending." },
      { number: "03", title: "Explore", description: "Tried two layouts for plan features before choosing one." },
      { number: "04", title: "Design", description: "Desktop, mobile and checkout, built from shared components." },
      { number: "05", title: "Measure", description: "Read Microsoft Clarity click heatmaps of the live page." },
    ],
  },
  insights: {
    caption: "03  ·  Key insights",
    title: "Four problems on one page.",
    text: "Each problem became a change in the redesign.",
    cards: [
      { number: "01", title: "Confusing prices", description: "Shown per month, not what you actually pay." },
      { number: "02", title: "Plans looked the same", description: "One shared benefit list for every plan." },
      { number: "03", title: "Little trust", description: "No rating, no reviews, no payment methods." },
      { number: "04", title: "No closing step", description: "The page ended with no way back to a plan." },
    ],
    statement: {
      title: "The goal",
      text: "Help learners pick a plan without doing the math.",
    },
  },
  decisions: {
    caption: "04  ·  What changed",
    items: [
      {
        number: "Change 1",
        title: "Proof at the top",
        text: "The rating and reviewer faces now sit above the headline, so learners see that 380+ people rated OneIELTS 4.6 before they read a single price.",
        image: "/images/projects/oneielts-pricing/decision-1.jpg",
        alt: "Before and after of the page header: a long benefit list, then a rating with reviewer faces above the headline.",
      },
      {
        number: "Change 2",
        title: "Show the real price",
        text: "The total price is the biggest number, with the saving next to it. Each plan says how it is billed, and the Most Popular plan stands out with a clear Buy Plan button.",
        image: "/images/projects/oneielts-pricing/decision-2.jpg",
        alt: "Before and after of the plan cards: per-month prices, then the total price with the saving next to it.",
      },
      {
        number: "Change 3",
        title: "Features in each plan",
        text: "I tried two layouts: one shared benefit list, or features inside each card. Putting the features in each plan shows what is different between them, so the plans no longer look the same.",
        image: "/images/projects/oneielts-pricing/decision-3.jpg",
        alt: "Option A with one shared benefit list, and option B with features inside each plan card.",
      },
      {
        number: "Change 4",
        title: "Real instructors behind every test",
        text: "Expert profiles with experience and stats, plus student videos, show new users that real people check their tests. Payment methods sit right above them.",
        image: "/images/projects/oneielts-pricing/decision-4.jpg",
        alt: "Before and after of the experts section: simple photos, then profiles with stats, payment methods and student videos.",
      },
    ],
    figures: [
      {
        src: "/images/projects/oneielts-pricing/mobile.jpg",
        alt: "Three mobile screens: the first screen with the recommended plan, IELTS experts, and proof with the next step.",
        width: 2000,
        height: 1500,
        caption: "On mobile, the Most Popular plan shows first, so it is visible without scrolling",
      },
      {
        src: "/images/projects/oneielts-pricing/before-after.jpg",
        alt: "The old and new pricing pages side by side, full length.",
        width: 1600,
        height: 2850,
        caption: "Before and after, side by side",
      },
    ],
  },
  results: {
    title: "The impact",
    intro: "A click heatmap of the live pricing page on desktop, from Microsoft Clarity, shows where learners click. Buy Plan is the hottest spot, most clicks land on the first plan and then the best value plan, and clicks drop sharply below the plans, so the first screen carries the page. The FAQ still gets clicks, so it stays.",
    stats: [],
    figure: {
      src: "/images/projects/oneielts-pricing/impact.jpg",
      alt: "Click heatmap of the live pricing page with the hottest spots on the Buy Plan buttons, next to four findings: Buy Plan is the hottest spot, first plan leads and best value follows, the decision happens up top, and the FAQ still gets clicks.",
      width: 2000,
      height: 1461,
      caption: "Source: Microsoft Clarity click heatmap, desktop, December 2026",
    },
  },
  lessons: {
    caption: "05  ·  What I learned",
    title: "Takeaways from the pricing page.",
    items: [
      {
        title: "Show what people actually pay.",
        text: "A per-month price looks cheaper, but it makes learners do the math. The real total, with the saving next to it, is easier to trust.",
      },
      {
        title: "Proof belongs before the ask.",
        text: "Ratings, real instructors and payment methods answer “can I trust this?” before learners reach the Buy button.",
      },
      {
        title: "The first screen carries the page.",
        text: "The heatmap showed that the decision happens up top, so the most important things have to be there.",
      },
    ],
  },
};

const steady: CaseStudy = {
  eyebrow: "Case study  ·  Fintech  ·  iOS app  ·  Self-initiated concept",
  title: "Steady: a steady salary from uneven freelance income",
  lead: "Steady turns uneven US-dollar income into a fixed monthly salary for freelancers in Bangladesh. Every payment fills this month’s salary first, the rest becomes a buffer for slow months, and every payment becomes proof of income a bank can check.",
  meta: [
    { label: "Role", value: "Product designer, end to end" },
    { label: "Type", value: "Self-initiated product concept" },
    { label: "Timeline", value: "6 weeks, 2026" },
    { label: "Platform", value: "iOS" },
    { label: "Tools", value: "Figma, Mobbin, Claude" },
  ],
  hero: "/images/projects/steady/hero.jpg",
  glance: [
    { value: "90", label: "Screens across five flows" },
    { value: "20", label: "Components with light and dark modes" },
    { value: "6 weeks", label: "From research to prototype and handoff" },
  ],
  challenge: {
    caption: "01  ·  The problem",
    title: "Good months. Dry months. Same rent.",
    paragraphs: [
      "Freelancers in Bangladesh earn in dollars, often late and in uneven amounts. A typical freelancer can earn $2,400 one month, $350 the next and $1,600 after that, while rent, food, bills and family support cost about ৳50,000 every month.",
      "On top of that, 3–5% of every payment is lost to exchange markups and withdrawal costs, and with no salary certificate to show a bank, loans and credit cards get rejected.",
    ],
    goalTitle: "The idea in one line",
    goal: "Your income, paid like a salary. Set a salary from what you need, get paid with the salary filled first, and save the rest as a buffer counted in months.",
    figure: {
      src: "/images/projects/steady/problem.jpg",
      alt: "Monthly income of $2,400, $350 and $1,600 against a fixed ৳50,000 need, with a 3x gap between months, 3–5% lost to fees and no salary certificates.",
      width: 2000,
      height: 1218,
      caption: "The problem in numbers, from news, industry reports, freelancer forums and the 2026-27 budget",
    },
  },
  role: {
    caption: "02  ·  My role",
    title: "Product designer, end to end, from research to handoff.",
    text: "Steady is a self-initiated concept. I ran the research, mapped the information architecture and flows, wrote the copy, built the design system and designed every screen, then prepared a prototype and handoff files.",
    badges: [
      "Desk research",
      "App teardown",
      "Interviews (simulated)",
      "Affinity mapping",
      "Information architecture",
      "UX writing",
      "Design system",
      "Prototyping",
      "Handoff",
    ],
  },
  process: {
    title: "How I approached it",
    intro: "I started with the money, not with the app. Desk research and app screens are real. Interviews are simulated to show the method and are marked that way.",
    steps: [
      { number: "01", title: "Desk research", description: "7 findings from news, reports and freelancer threads, Sep to Nov 2026." },
      { number: "02", title: "App teardown", description: "20 screens from Monzo, Starling, Revolut, Wise and more on Mobbin." },
      { number: "03", title: "Interviews", description: "4 simulated interviews, 30 minutes each, on income, fees and proof." },
      { number: "04", title: "Define", description: "23 notes grouped into themes, then 6 insights and four design goals." },
      { number: "05", title: "Design", description: "Grey-box wireframes with real copy, a design system, then 90 screens." },
    ],
    figure: {
      src: "/images/projects/steady/wireframes.jpg",
      alt: "Five wireframes: phone number, monthly need, payment detail, lean mode options and income statement preview.",
      width: 2000,
      height: 1451,
      caption: "Grey boxes first. I wrote real copy and real numbers in the wireframes, most problems showed up in the words, not the layout.",
    },
  },
  insights: {
    caption: "03  ·  Key insights",
    title: "Apps move money. None of them plan it.",
    text: "I grouped every quote and observation until themes appeared, then turned each insight into an opportunity. Comparing the apps freelancers already use showed that each one solves a piece, but none turns a payment into a salary.",
    cards: [
      {
        number: "Insight 1",
        title: "People plan payment to payment",
        description: "Not month to month. A big month feels like a bonus. Opportunity: pay them a fixed salary on a set day.",
      },
      {
        number: "Insight 2",
        title: "Slow months are survived by borrowing",
        description: "Savings run out after two dry months. Opportunity: keep a buffer, shown in months, and warn early.",
      },
      {
        number: "Insight 3",
        title: "Fees are felt, not seen",
        description: "3 of 4 people couldn’t name their exchange rate. Opportunity: show the fee and rate before the final amount.",
      },
      {
        number: "Insight 4",
        title: "Proof of income is missing",
        description: "Banks ask for a salary certificate freelancers don’t have, and trust depends on a real bank behind the app.",
      },
    ],
    statement: {
      title: "How might we",
      text: "How might we turn uneven dollar payments into a steady taka salary, without hiding fees or locking people in?",
    },
    figure: {
      src: "/images/projects/steady/affinity.jpg",
      alt: "Affinity map with four clusters, income swings, slow months, fees, trust and proof, and three key insights turned into opportunities.",
      width: 2000,
      height: 1185,
      caption: "23 notes, 4 clusters, 6 insights",
    },
  },
  decisions: {
    caption: "04  ·  The solution",
    items: [
      {
        number: "Decision 1",
        title: "One question on Home: what can I spend?",
        text: "Home answers the question people asked most. One big “safe to spend” number with about ৳1,620 a day under it, a salary card that shows when this month’s salary was paid, and the buffer shown as “covers 2.1 months of salary”, which reads clearer than a taka total. Everything else is one tap away.",
        image: "/images/projects/steady/decision-1.jpg",
        alt: "Steady Home screen with notes on safe to spend, salary card, buffer in months, recent activity, notifications and four tabs.",
      },
      {
        number: "Decision 2",
        title: "No surprises. The fee shows up before the final amount.",
        text: "Fees were the top complaint in research. When a payment arrives, Steady shows the expected taka while it’s on the way, then the fee and exchange rate before the amount you got, and finally where it went: salary first, the rest to the buffer.",
        image: "/images/projects/steady/decision-2.jpg",
        alt: "Four payment screens: in-app banner, payment on the way, payment detail with fee and rate, and payment summary.",
      },
      {
        number: "Decision 3",
        title: "Trust before money. Tell people why, then ask.",
        text: "Before asking for a national ID, Steady explains who holds the money and why it needs the ID. Scanning uses live framing for the front and back, and every error screen has a next step. Once verified, people move straight into salary setup.",
        image: "/images/projects/steady/decision-3.jpg",
        alt: "Sign-up screens: why we need your NID, scan NID and verified.",
      },
    ],
  },
  results: {
    title: "The outcome",
    intro: "Five flows built around one loop: get paid, fill the salary, save the rest. Sign up and verify, set up salary, a payment arrives, a slow month with lean mode, and a shareable income statement a bank can check.",
    stats: [
      { value: "90", label: "Screens, where every state has a way forward" },
      { value: "5", label: "Flows, from sign-up to income proof" },
      { value: "4", label: "Tabs, each answering one question" },
    ],
    figure: {
      src: "/images/projects/steady/all-screens.jpg",
      alt: "A grid of Steady screens across sign-up, salary setup, Home, payments, buffer, lean mode, profile, income statement and notifications.",
      width: 2000,
      height: 1894,
      caption: "A sample from the five flows, the notification states and the detail pages",
    },
    note: {
      title: "A note on the data",
      text: "Steady is a self-initiated concept. Desk research and app screens are real. Interviews and the persona are simulated to show the method, and will be replaced with real sessions before the product is built.",
    },
  },
  lessons: {
    caption: "05  ·  What I learned",
    title: "Takeaways from designing Steady.",
    items: [
      {
        title: "Start with the money, not the app.",
        text: "Understanding how freelancers actually get paid, and what they lose on the way, shaped every screen more than any UI pattern.",
      },
      {
        title: "Words before colour.",
        text: "Writing real copy and real numbers in grey wireframes showed most of the problems early, like “covers 2.1 months” beating a taka total.",
      },
      {
        title: "Honest beats clever.",
        text: "Showing the fee and rate before the final amount, and never lowering a salary without asking, builds the trust a money app needs.",
      },
    ],
  },
};

/** Projects with their own written case study. Others show the OneIELTS template for now. */
export const caseStudies: Record<string, CaseStudy> = { oneielts, onepte, steady, "oneielts-pricing": oneieltsPricing };

export function getCaseStudy(slug: string): { study: CaseStudy; own: boolean } {
  const own = slug in caseStudies;
  return { study: caseStudies[slug] ?? oneielts, own };
}
