"use client";

import { useState } from "react";
import { Project, projectGroups } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

const filters = ["All", ...projectGroups] as const;
type Filter = (typeof filters)[number];

export function ProjectFilter({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Filter>("All");
  const visible = active === "All" ? projects : projects.filter((p) => p.group === active);

  return (
    <>
      <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={active === f}
            onClick={() => setActive(f)}
            className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors ${
              active === f
                ? "border-accent bg-accent text-ink-900"
                : "border-white/10 text-slate-300 hover:border-white/30 hover:text-white"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <li key={p.slug}>
            <ProjectCard project={p} />
          </li>
        ))}
      </ul>
    </>
  );
}
