import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ArrowRight, PageHeader, Pill, Section, Tag, pillButton, pillButtonSecondary } from "@/components/v2/PageHeader";
import { getCaseStudy } from "@/lib/case-study";
import { primaryDetail, projects } from "@/lib/data";
import { bandPadding, container } from "@/lib/layout";

// One case-study layout (design canvas "Case study"). Projects with their own
// written case study (src/lib/case-study.ts) show it; the others show the
// OneIELTS story for now.
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  if (!projects.some((p) => p.slug === slug)) return {};
  const { study: c, own } = getCaseStudy(slug);
  return {
    title: c.title,
    description: c.lead,
    alternates: { canonical: `/projects/${own ? slug : primaryDetail.project}` },
  };
}

/** Design: one case-study chapter. Heading on the left, content on the right. */
function Chapter({ id, title, caption, children }: { id?: string; title: string; caption?: string; children: ReactNode }) {
  return (
    <div id={id} className="flex flex-col gap-6 border-t border-line pt-10 md:flex-row md:gap-12">
      <div className="flex flex-col gap-2 md:w-[280px] md:shrink-0">
        {caption && <p className="text-[14px] text-text-secondary">{caption}</p>}
        <h2 className="text-[28px] font-normal leading-tight md:text-[32px]">{title}</h2>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-5 text-[17px] leading-[1.65] text-text-secondary">{children}</div>
    </div>
  );
}

/** A full-width evidence image (analytics, heatmaps) with a caption. */
function CaseFigure({
  src,
  alt,
  width,
  height,
  caption,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}) {
  return (
    <figure className="flex w-full flex-col gap-3">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(min-width: 1120px) 1120px, 100vw"
        className="h-auto w-full rounded-2xl border border-line"
      />
      {caption && <figcaption className="text-[13px] text-text-secondary">{caption}</figcaption>}
    </figure>
  );
}

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`flex flex-col gap-2 rounded-2xl bg-panel p-6 ${className}`}>{children}</div>;
}

export default async function ProjectDetailPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  const { study: c } = getCaseStudy(slug);

  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];
  const liveLabel = c.liveLabel ?? "View live website";
  const tags = c.eyebrow
    .split("·")
    .map((t) => t.trim())
    .filter((t) => t && t.toLowerCase() !== "case study");

  return (
    <>
      <PageHeader>
        <Link
          href="/projects"
          className="flex min-h-11 w-fit items-center gap-2 text-[15px] font-medium hover:text-accent-text"
        >
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
          All work
        </Link>
        <h1 className="max-w-[900px] text-[30px] font-normal leading-[1.2] tracking-[-0.01em] md:text-[40px] lg:text-[48px]">
          {c.title}
        </h1>
        <div className="flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
        <p className="max-w-[760px] text-[17px] leading-[1.6] text-text-secondary">{c.lead}</p>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6 md:grid-cols-5">
          {c.meta.map((m) => (
            <div key={m.label} className="flex flex-col gap-1">
              <dt className="text-[13px] text-text-secondary">{m.label}</dt>
              <dd className="text-[15px] leading-6">{m.value}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap gap-3">
          {c.fullCaseStudyUrl ? (
            <a
              href={c.fullCaseStudyUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="See full case study on Behance (opens in a new tab)"
              className={pillButton}
            >
              See full case study &nbsp;↗
            </a>
          ) : (
            !c.liveUrl && (
              <a href="#at-a-glance" className={pillButton}>
                Read the case study <ArrowRight />
              </a>
            )
          )}
          {c.liveUrl && (
            <a
              href={c.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${liveLabel} (opens in a new tab)`}
              className={c.fullCaseStudyUrl ? pillButtonSecondary : pillButton}
            >
              {liveLabel} &nbsp;↗
            </a>
          )}
        </div>
      </PageHeader>

      <Section className="flex flex-col gap-14 py-16 md:gap-16 md:py-20">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-raised md:aspect-[1176/640]">
          <Image src={c.hero} alt="" fill priority sizes="(min-width: 1120px) 1120px, 100vw" className="object-cover" />
        </div>

        {/* At a glance */}
        <dl id="at-a-glance" className="grid gap-4 sm:grid-cols-3">
          {c.glance.map((s) => (
            <div key={s.label} className="flex flex-col gap-1 rounded-2xl bg-panel p-6">
              <dt className="order-2 text-[14px] leading-5 text-text-secondary">{s.label}</dt>
              <dd className="order-1 text-[32px] leading-tight text-text-primary md:text-[40px]">{s.value}</dd>
            </div>
          ))}
        </dl>

        <Chapter caption={c.challenge.caption} title={c.challenge.title}>
          {c.challenge.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <Card>
            <p className="text-[15px] font-semibold text-text-primary">{c.challenge.goalTitle}</p>
            <p>{c.challenge.goal}</p>
          </Card>
        </Chapter>
        {c.challenge.figure && <CaseFigure {...c.challenge.figure} />}

        <Chapter caption={c.role.caption} title={c.role.title}>
          <p>{c.role.text}</p>
          <div className="flex flex-wrap gap-2">
            {c.role.badges.map((b) => (
              <Pill key={b}>{b}</Pill>
            ))}
          </div>
        </Chapter>

        <Chapter title={c.process.title}>
          <p>{c.process.intro}</p>
          <ol className="grid gap-4 sm:grid-cols-2">
            {c.process.steps.map((s) => (
              <li key={s.number}>
                <Card className="h-full">
                  <p className="text-[13px]">{s.number}</p>
                  <p className="text-[20px] leading-tight text-text-primary">{s.title}</p>
                  <p className="text-[15px] leading-6">{s.description}</p>
                </Card>
              </li>
            ))}
          </ol>
        </Chapter>
        {c.process.figure && <CaseFigure {...c.process.figure} />}

        <Chapter caption={c.insights.caption} title={c.insights.title}>
          <p>{c.insights.text}</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {c.insights.cards.map((i) => (
              <Card key={i.number}>
                <p className="text-[13px]">{i.number}</p>
                <p className="text-[20px] leading-tight text-text-primary">{i.title}</p>
                <p className="text-[15px] leading-6">{i.description}</p>
              </Card>
            ))}
          </div>
          {c.insights.statement && (
            <Card className="border border-chip-line bg-chip">
              <p className="text-[13px] text-accent-text">{c.insights.statement.title}</p>
              <p className="text-[20px] leading-snug text-text-primary md:text-[22px]">{c.insights.statement.text}</p>
            </Card>
          )}
        </Chapter>
        {c.insights.figure && <CaseFigure {...c.insights.figure} />}

        <Chapter caption={c.decisions.caption} title="The solution">
          <p>The changes that mattered most, and why.</p>
        </Chapter>
        <div className="flex flex-col gap-12">
          {c.decisions.items.map((d, i) => (
            <div
              key={d.number}
              className={`flex flex-col items-center gap-6 md:gap-10 lg:flex-row ${i % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
            >
              <div className="relative aspect-[1.4] w-full shrink-0 overflow-hidden rounded-2xl bg-raised lg:w-[560px]">
                <Image src={d.image} alt={d.alt ?? ""} fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-3">
                <p className="text-[14px] text-text-secondary">{d.number}</p>
                <h3 className="text-[24px] font-normal leading-tight md:text-[28px]">{d.title}</h3>
                <p className="text-[17px] leading-[1.65] text-text-secondary">{d.text}</p>
              </div>
            </div>
          ))}
        </div>
        {c.decisions.figures?.map((f) => <CaseFigure key={f.src} {...f} />)}

        <Chapter title={c.results.title}>
          <p>{c.results.intro}</p>
          {c.results.stats.length > 0 && (
            <dl className="grid gap-4 sm:grid-cols-3">
              {c.results.stats.map((s) => (
                <div key={s.label} className="flex flex-col gap-1 rounded-2xl bg-panel p-5">
                  <dt className="order-2 text-[14px] leading-5">{s.label}</dt>
                  <dd className="order-1 text-[32px] leading-tight text-text-primary">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
          {c.results.note && (
            <Card>
              <p className="text-[15px] font-semibold text-text-primary">{c.results.note.title}</p>
              <p>{c.results.note.text}</p>
            </Card>
          )}
          {c.results.quote && (
            <figure className="flex flex-col gap-3 rounded-2xl bg-raised p-6">
              <blockquote className="text-text-primary">{c.results.quote}</blockquote>
              <figcaption className="text-[14px]">
                {c.results.quoteName}, {c.results.quoteRole}
              </figcaption>
            </figure>
          )}
        </Chapter>
        {c.results.figure && <CaseFigure {...c.results.figure} />}

        <Chapter caption={c.lessons.caption} title={c.lessons.title}>
          {c.lessons.items.map((l) => (
            <div key={l.title} className="flex flex-col gap-1">
              <p className="font-semibold text-text-primary">{l.title}</p>
              <p>{l.text}</p>
            </div>
          ))}
        </Chapter>
      </Section>

      {/* Next project */}
      {next && next.slug !== slug && (
        <section aria-label="Next project" className={`pb-20 ${bandPadding}`}>
          <div className={`${container} flex flex-col gap-4`}>
            <p className="text-[14px] text-text-secondary">Next project</p>
            <Link
              href={`/projects/${next.slug}`}
              className="group flex flex-col gap-5 rounded-2xl bg-panel p-4 transition-colors hover:bg-raised md:flex-row md:items-center md:gap-8"
            >
              <span className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-xl md:w-[360px]">
                <Image src={next.image} alt="" fill sizes="(min-width: 768px) 360px, 100vw" className="object-cover" />
              </span>
              <span className="flex flex-col gap-3 px-2 pb-2 md:px-0">
                <span className="text-[24px] leading-tight md:text-[28px]">{next.title}</span>
                <span className="flex items-center gap-2 text-[15px] font-medium text-accent-text">
                  Read case study <ArrowRight />
                </span>
              </span>
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
