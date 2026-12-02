"use client";

import { useState } from "react";
import { WorkCard } from "./WorkCard";
import { projectFilters, projects, type ProjectFilter } from "@/lib/data";
import { projectResults } from "@/lib/work";

const labels: Record<ProjectFilter, string> = {
  All: "All work",
  "Product Design": "Product design",
  "Design Systems": "Design systems",
  Branding: "Branding",
  "Website Design": "Website design",
};

/** Design: filter chips above the project grid. */
export function WorkGrid() {
  const [active, setActive] = useState<ProjectFilter>("All");
  const visible = active === "All" ? projects : projects.filter((p) => p.categories.includes(active));
  // Only offer filters that match at least one project.
  const filters = projectFilters.filter((f) => f === "All" || projects.some((p) => p.categories.includes(f)));

  return (
    <div className="flex flex-col gap-8">
      <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
        {filters.map((f) => {
          const selected = f === active;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={selected}
              onClick={() => setActive(f)}
              className={`h-11 cursor-pointer rounded-full border px-[18px] text-[14px] font-medium transition-colors ${
                selected
                  ? "border-action-primary bg-action-primary text-text-inverse"
                  : "border-line bg-panel text-text-primary hover:border-border-control"
              }`}
            >
              {labels[f]}
            </button>
          );
        })}
      </div>
      <div className="grid gap-x-8 gap-y-12 md:grid-cols-2">
        {visible.map((p, i) => (
          <WorkCard key={p.slug} {...p} level={2} result={projectResults[p.slug]} priority={i < 2} />
        ))}
      </div>
    </div>
  );
}
