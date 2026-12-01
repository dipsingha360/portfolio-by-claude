import Link from "next/link";
import { site } from "@/lib/data";
import { bandPadding, container } from "@/lib/layout";

/** Design: footer on a rounded panel. Contact line on the left, profiles on the right. */
export function SiteFooter() {
  const profile = (label: string) => site.socials.find((s) => s.label === label)?.href ?? "#";
  return (
    <footer className={`mt-auto rounded-t-[40px] bg-panel pb-8 pt-16 md:rounded-t-[56px] ${bandPadding}`}>
      <div className={`${container} flex flex-col gap-10`}>
        <div className="flex flex-col justify-between gap-6 text-[18px] leading-7 sm:flex-row">
          <div className="flex flex-col gap-1.5">
            <span>Let’s talk. I’m open to new opportunities.</span>
            <Link href="/contact" className="w-fit underline underline-offset-4 hover:text-accent-text">
              Drop me a message
            </Link>
          </div>
          <div className="flex flex-col gap-1.5 sm:items-end">
            <span>
              I’m also on{" "}
              <a href={profile("LinkedIn")} className="underline underline-offset-4 hover:text-accent-text">
                LinkedIn
              </a>
            </span>
            <a href={profile("Dribbble")} className="w-fit underline underline-offset-4 hover:text-accent-text">
              Dribbble
            </a>
            <a href={profile("Behance")} className="w-fit underline underline-offset-4 hover:text-accent-text">
              Behance
            </a>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-3 border-t border-line pt-6 text-[13px] text-text-secondary sm:flex-row">
          <span>© 2026 {site.name} · Bangladesh, working worldwide</span>
          <span className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/how-i-work" className="hover:text-text-primary">
              How I work
            </Link>
            <Link href="/blog" className="hover:text-text-primary">
              Blog
            </Link>
            <a href={`mailto:${site.email}`} className="hover:text-text-primary">
              {site.email}
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
