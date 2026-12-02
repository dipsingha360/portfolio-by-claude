import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, PageHeader, Section, pillButton } from "@/components/v2/PageHeader";
import { WorkGrid } from "@/components/v2/WorkGrid";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected projects across learning products, design systems and mobile apps. Each case study walks through the problem, what I did and what changed.",
};

// Design (canvas "Work"): header, filter chips, project grid, call to action.
export default function WorkPage() {
  const accent = "text-accent-text";
  return (
    <>
      <PageHeader>
        <p className="text-[15px] text-text-secondary">Work</p>
        <h1 className="max-w-[880px] text-[30px] font-normal leading-[1.22] tracking-[-0.01em] md:text-[40px] lg:text-[48px]">
          Selected projects across <span className={accent}>learning products</span>,{" "}
          <span className={accent}>design systems</span> and <span className={accent}>mobile apps</span>.
        </h1>
        <p className="max-w-[600px] text-[17px] leading-[1.6] text-text-secondary">
          Each case study walks through the problem, what I did, and what changed after launch.
        </p>
      </PageHeader>

      <Section className="pt-16">
        <WorkGrid />
      </Section>

      <Section className="flex flex-col items-center gap-6 pb-16 pt-24 text-center">
        <p className="max-w-[760px] text-[26px] leading-[1.3] md:text-[36px]">
          Want the full story behind a project?{" "}
          <span className="text-accent-text">I’m happy to walk you through it.</span>
        </p>
        <Link href="/contact" className={pillButton}>
          Book a call <ArrowRight />
        </Link>
      </Section>
    </>
  );
}
