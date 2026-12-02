import Link from "next/link";
import { ArrowRight, PageHeader, pillButton } from "@/components/v2/PageHeader";

export default function NotFound() {
  return (
    <PageHeader>
      <p className="text-[15px] text-text-secondary">Page not found</p>
      <h1 className="max-w-[880px] text-[30px] font-normal leading-[1.22] tracking-[-0.01em] md:text-[40px] lg:text-[48px]">
        This page doesn’t exist. <span className="text-accent-text">Let’s get you back on track.</span>
      </h1>
      <p className="max-w-[600px] text-[17px] leading-[1.6] text-text-secondary">
        The link may be old or mistyped. You can head home or look through my work.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link href="/" className={pillButton}>
          Go to Home <ArrowRight />
        </Link>
        <Link
          href="/projects"
          className="inline-flex min-h-12 items-center rounded-full border border-line px-[22px] text-[15px] font-medium hover:border-border-control"
        >
          See my work
        </Link>
      </div>
    </PageHeader>
  );
}
