import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ResumeButton } from "@/components/ResumeButton";
import { ArrowRight, PageHeader, Section, pillButton } from "@/components/v2/PageHeader";
import { about as a } from "@/lib/about";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description: a.hero.lead,
};

/** Design: a section with its heading on the left and content on the right. */
function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-6 border-t border-line pt-10 md:flex-row md:gap-12">
      <h2 className="text-[28px] font-normal leading-tight md:w-[280px] md:shrink-0 md:text-[32px]">{title}</h2>
      <div className="flex min-w-0 flex-1 flex-col gap-5">{children}</div>
    </section>
  );
}

// Design (canvas "About"): statement, photo and story, experience, tools,
// skills, how I work, then a call to action.
export default function AboutPage() {
  return (
    <>
      <PageHeader className="gap-10">
        <h1 className="text-[34px] font-normal leading-[1.15] tracking-[-0.01em] md:text-[48px] lg:text-[56px]">
          Product designer.
          <br />
          Design team lead. Systems builder.
        </h1>
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:gap-12">
          <div className="relative aspect-square w-full max-w-[320px] shrink-0 overflow-hidden rounded-2xl bg-raised">
            <Image
              src={a.hero.image}
              alt="Portrait of Dip Singha"
              fill
              priority
              sizes="320px"
              className="object-cover"
            />
          </div>
          <div className="flex flex-1 flex-col gap-5 text-[17px] leading-[1.65] text-text-secondary">
            <p className="text-[20px] leading-[1.5] text-text-primary">{a.hero.lead}</p>
            {a.story.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <div className="flex flex-wrap gap-3 pt-2">
              <ResumeButton variant="secondary" />
            </div>
          </div>
        </div>
      </PageHeader>

      <Section className="flex flex-col gap-14 py-16 md:py-20">
        <dl className="grid gap-4 sm:grid-cols-3">
          {a.facts.map((f) => (
            <div key={f.label} className="flex flex-col gap-1 rounded-2xl bg-panel p-6">
              <dt className="order-2 text-[14px] leading-5 text-text-secondary">{f.label}</dt>
              <dd className="order-1 text-[40px] leading-tight">{f.value}</dd>
            </div>
          ))}
        </dl>

        <Row title="Experience">
          <ol className="flex flex-col">
            {a.journey.rows.map((r) => (
              <li key={`${r.title}-${r.number}`} className="flex flex-col gap-2 border-b border-line py-6 first:pt-0">
                <p className="text-[14px] text-text-secondary">
                  {r.number} · {r.duration}
                </p>
                <h3 className="text-[24px] font-normal leading-tight">{r.title}</h3>
                <p className="text-[16px] leading-[1.6] text-text-secondary">{r.description}</p>
              </li>
            ))}
          </ol>
          <p className="text-[14px] text-text-secondary">
            There’s more on{" "}
            <a
              href={site.socials.find((s) => s.label === "LinkedIn")?.href}
              className="text-text-primary underline underline-offset-4 hover:text-accent-text"
            >
              LinkedIn
            </a>
            .
          </p>
        </Row>

        <Row title="Current main tools">
          <ul className="flex flex-wrap gap-2">
            {a.tools.items.map((t) => (
              <li
                key={t.name}
                className="flex min-h-11 items-center gap-2.5 rounded-full border border-line bg-panel py-2 pl-3 pr-4 text-[15px] leading-5"
              >
                {t.icon && (
                  <Image
                    src={t.icon}
                    alt=""
                    width={20}
                    height={20}
                    className={`size-5 object-contain ${t.invertOnDark ? "[[data-theme=dark]_&]:invert" : ""}`}
                    unoptimized
                  />
                )}
                {t.name}
              </li>
            ))}
          </ul>
          <p className="text-[15px] text-text-secondary">{a.tools.text}</p>
        </Row>

        <Row title="Skills">
          <ul className="grid gap-4 sm:grid-cols-2">
            {a.skills.cards.map((s) => (
              <li key={s.title} className="flex flex-col gap-1 rounded-2xl bg-panel p-5">
                <span className="text-[18px] leading-snug">{s.title}</span>
                <span className="text-[15px] leading-6 text-text-secondary">{s.description}</span>
              </li>
            ))}
          </ul>
        </Row>

        <Row title={a.habits.title}>
          <ol className="flex flex-col gap-5">
            {a.habits.cards.map((h) => (
              <li key={h.title} className="flex flex-col gap-1">
                <span className="text-[18px] leading-snug">
                  {h.number} · {h.title}
                </span>
                <span className="text-[16px] leading-[1.6] text-text-secondary">{h.description}</span>
              </li>
            ))}
          </ol>
          <Link href="/how-i-work" className="w-fit text-[15px] font-medium underline underline-offset-4 hover:text-accent-text">
            See my full process
          </Link>
        </Row>
      </Section>

      <Section className="flex flex-col items-center gap-6 pb-20 text-center">
        <p className="max-w-[760px] text-[26px] leading-[1.3] md:text-[36px]">
          Hiring a product designer? <span className="text-accent-text">Let’s talk.</span>
        </p>
        <Link href="/contact" className={pillButton}>
          Drop me a message <ArrowRight />
        </Link>
      </Section>
    </>
  );
}
