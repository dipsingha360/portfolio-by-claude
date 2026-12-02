import Image from "next/image";
import Link from "next/link";
import { Tag } from "./PageHeader";

/** Design: project card with a framed screenshot, title, tags and one result line. */
export function WorkCard({
  slug,
  title,
  tags,
  image,
  result,
  level = 3,
  priority = false,
}: {
  slug: string;
  title: string;
  tags: string;
  image: string;
  result?: string;
  level?: 2 | 3;
  priority?: boolean;
}) {
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <article className="group relative flex flex-col gap-4">
      <div className="rounded-2xl bg-raised p-3 transition-colors group-hover:bg-line sm:p-5 sm:pb-0">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[10px] sm:rounded-b-none">
          <Image
            src={image}
            alt=""
            fill
            priority={priority}
            sizes="(min-width: 1120px) 528px, (min-width: 768px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
      <Heading className="text-[22px] font-normal leading-tight md:text-[24px]">
        <Link href={`/projects/${slug}`} className="after:absolute after:inset-0 hover:text-accent-text">
          {title}
        </Link>
      </Heading>
      <div className="flex flex-wrap gap-1.5">
        {tags.split(" · ").map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </div>
      {result && <p className="text-[15px] leading-6 text-text-secondary">{result}</p>}
    </article>
  );
}
