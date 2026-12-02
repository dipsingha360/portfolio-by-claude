import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ResumeButton } from "@/components/ResumeButton";
import { ArrowRight, PageHeader, Pill, QuoteMark, Section, pillButton } from "@/components/v2/PageHeader";
import { WorkCard } from "@/components/v2/WorkCard";
import { about } from "@/lib/about";
import { projects, reviews, site } from "@/lib/data";
import { projectResults, reelImages } from "@/lib/work";

export const metadata: Metadata = {
  description:
    "Dip Singha is a product designer based in Bangladesh, working worldwide. 3 years in product design, a background in graphic design, leading a product design team.",
};

const designSkills = [
  "UI design",
  "UX design",
  "User research",
  "Usability testing",
  "Wireframing",
  "Prototyping",
  "Interaction design",
  "Visual design",
  "Mobile app design",
];

const buildSkills = [
  "Design systems",
  "Design tokens",
  "Figma components",
  "Documentation and handoff",
  "HTML & CSS",
  "React basics",
  "Team leadership",
];

const companies = ["LiiLab", "Aditio", "OnePTE", "OneIELTS", "CallDoc"];

// Design (canvas "Home, Version 2"): statement header, selected work, project
// reel, specialization line, resume, about, skills, feedback, then the footer.
// The highlights block (reel, specialization, companies, at a glance) is
// hidden until it is rebuilt.
const showHighlights = false;

// Feedback uses placeholder reviews, so it is hidden until real ones arrive.
const showFeedback = false;

export default function Home() {
  const featured = projects.filter((p) => projectResults[p.slug]).slice(0, 2);
  const experience = about.journey.rows.filter((r) => !r.title.startsWith("BSc"));
  const facts = about.facts;
  const skillHighlight = "text-accent-text";

  return (
    <>
      <PageHeader>
        <QuoteMark />
        <h1 className="max-w-[960px] text-[30px] font-normal leading-[1.22] tracking-[-0.01em] md:text-[40px] lg:text-[48px]">
          I design products that users rely on in daily life, and the design systems that keep them
          consistent.
        </h1>
        <p className="max-w-[600px] text-[17px] leading-[1.6] text-text-secondary">
          I’m <strong className="font-semibold text-text-primary">{site.name}</strong>, a product
          designer with 3 years of experience. I lead a product team at LiiLab and build systems that
          help us ship faster.
        </p>
        <p className="flex items-center gap-2.5 text-[15px] font-semibold">
          <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
          Open to product designer roles, working worldwide.
        </p>
      </PageHeader>

      {/* Selected work */}
      <Section id="work" className="flex flex-col gap-10 pb-11 pt-14">
        <h2 className="sr-only">Selected work</h2>
        <div className="grid gap-x-8 gap-y-12 md:grid-cols-2">
          {featured.map((p, i) => (
            <WorkCard key={p.slug} {...p} result={projectResults[p.slug]} priority={i === 0} />
          ))}
        </div>
        <Link href="/projects" className={pillButton}>
          Explore more work <ArrowRight />
        </Link>
      </Section>

      {/* Hidden for now (to be rebuilt): project reel, specialization line,
          companies and "At a glance". Set showHighlights to true to bring it back. */}
      {showHighlights && (
        <>
      {/* Project reel: a slow loop, off when the visitor prefers reduced motion */}
      <div aria-hidden="true" className="overflow-hidden py-2">
        <div className="reel-track flex w-max gap-4 px-4">
          {[...reelImages, ...reelImages].map((src, i) => (
            <div
              key={`${src}-${i}`}
              className="relative h-[220px] w-[180px] shrink-0 overflow-hidden rounded-2xl border border-line bg-raised md:h-[300px] md:w-[240px]"
            >
              <Image src={src} alt="" fill sizes="240px" className="object-cover" />
            </div>
          ))}
        </div>
      </div>

      {/* Specialization */}
      <Section className="px-0 pb-11 pt-[72px] text-center">
        <p className="mx-auto max-w-[820px] text-[26px] leading-[1.3] md:text-[36px]">
          Specializing in <span className={skillHighlight}>learning products and design systems</span>{" "}
          for web and mobile teams.
        </p>
      </Section>

      <Section label="Products and companies I’ve worked with" className="pb-16 pt-2">
        <ul className="flex flex-wrap justify-center gap-x-[clamp(24px,6vw,80px)] gap-y-4 text-[22px] font-semibold tracking-[0.02em] text-text-secondary">
          {companies.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </Section>

      {/* At a glance */}
      <Section label="At a glance" className="pb-8">
        <dl className="grid gap-4 sm:grid-cols-3">
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col gap-1 rounded-2xl bg-panel p-6">
              <dt className="order-2 text-[14px] leading-5 text-text-secondary">{f.label}</dt>
              <dd className="order-1 text-[40px] leading-tight">{f.value}</dd>
            </div>
          ))}
        </dl>
      </Section>
        </>
      )}

      {/* Work experiences */}
      <Section className="flex flex-col gap-2 py-16">
        <h2 className="text-[28px] font-normal">Work experiences</h2>
        <p className="mb-6 text-[14px] text-text-secondary">
          3 years in product design, after starting out in graphic design.
        </p>
        <ol className="flex flex-col">
          {experience.map((r) => (
            <li
              key={`${r.title}-${r.number}`}
              className="flex flex-col gap-2 border-t border-line py-7 last:border-b md:flex-row md:gap-12"
            >
              <p className="text-[14px] leading-5 text-text-secondary md:mt-1.5 md:w-[180px] md:shrink-0">
                {r.number}
                <br />
                {r.duration}
              </p>
              <div className="flex flex-col gap-2">
                <h3 className="text-[24px] font-normal leading-tight md:text-[28px]">{r.title}</h3>
                <p className="text-[15px] leading-6 text-text-secondary">{r.description}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-[14px] text-text-secondary">
          <ResumeButton variant="secondary" />
          <span>
            There’s more on{" "}
            <a
              href={site.socials.find((s) => s.label === "LinkedIn")?.href}
              className="text-text-primary underline underline-offset-4 hover:text-accent-text"
            >
              LinkedIn
            </a>
            .
          </span>
        </div>
      </Section>

      {/* About */}
      <Section id="about" className="flex flex-col gap-6 pb-16 md:flex-row md:gap-12">
        <h2 className="text-[36px] font-normal md:w-[280px] md:shrink-0">About</h2>
        <div className="flex flex-1 flex-col gap-[18px] text-[18px] leading-[1.6]">
          <p>
            I started as a graphic designer, then studied Computer Science and moved into product
            design. Today I lead a small design team at LiiLab working on learning products for
            students across web and mobile.
          </p>
          <p>
            Graphic design taught me to care about the details. Knowing HTML, CSS and some React helps
            me work closely with developers, so good ideas make it all the way to launch.
          </p>
          <Link href="/about" className="w-fit text-[16px] font-medium underline underline-offset-4 hover:text-accent-text">
            Read about me
          </Link>
        </div>
      </Section>

      {/* Skills */}
      <Section className="flex flex-col gap-14 pb-24">
        <div className="flex flex-col gap-6 md:flex-row md:gap-12">
          <h2 className="text-[36px] font-normal md:w-[280px] md:shrink-0">Design</h2>
          <div className="flex flex-1 flex-col gap-5">
            <p className="text-[26px] leading-[1.3] md:text-[30px]">
              Interfaces that feel <span className={skillHighlight}>simple</span>,{" "}
              <span className={skillHighlight}>friendly</span> and{" "}
              <span className={skillHighlight}>easy to learn</span>.
            </p>
            <div className="flex flex-wrap gap-2">
              {designSkills.map((s) => (
                <Pill key={s}>{s}</Pill>
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-6 md:flex-row md:gap-12">
          <h2 className="text-[36px] font-normal md:w-[280px] md:shrink-0">Systems &amp; Build</h2>
          <div className="flex flex-1 flex-col gap-5">
            <p className="text-[26px] leading-[1.3] md:text-[30px]">
              Design systems that <span className={skillHighlight}>grow with the product</span> and keep
              the <span className={skillHighlight}>whole team</span> in sync.
            </p>
            <div className="flex flex-wrap gap-2">
              {buildSkills.map((s) => (
                <Pill key={s}>{s}</Pill>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Feedback: hidden until there are real client reviews. Set showFeedback to true to bring it back. */}
      {showFeedback && (
      <Section className="flex flex-col gap-2 pb-24">
        <h2 className="text-[28px] font-normal">Feedback</h2>
        <p className="mb-8 text-[14px] text-text-secondary">What clients and teammates say about working with me.</p>
        <div className="grid gap-4 md:grid-cols-2">
          {reviews.rows.map((r, i) => (
            <figure key={i} className="flex min-h-[220px] flex-col justify-between gap-6 rounded-2xl bg-raised p-6">
              <blockquote className="text-[15px] leading-[1.6]">{r.text}</blockquote>
              <figcaption className="flex items-center gap-3">
                <span className="relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-line text-[13px]">
                  {r.avatar ? <Image src={r.avatar} alt="" fill sizes="40px" className="object-cover" /> : r.initials}
                </span>
                <span className="flex flex-col gap-0.5">
                  <span className="text-[14px] font-semibold">{r.name}</span>
                  <span className="text-[13px] text-text-secondary">{r.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>
      )}
    </>
  );
}
