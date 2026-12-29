import Image from "next/image";
import { Project, projectLink } from "@/data/projects";
import { TagList } from "./TagList";
import { ArrowIcon } from "./icons";

export function WorkCard({ project }: { project: Project }) {
  const link = projectLink(project);
  return (
    <article className="group grid overflow-hidden rounded-2xl border border-white/5 bg-ink-800/60 md:grid-cols-5">
      <div className="relative aspect-[16/10] bg-ink-800 md:col-span-3 md:aspect-auto md:min-h-[280px]">
        <Image
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          fill
          sizes="(min-width: 768px) 60vw, 100vw"
          className="object-cover object-top"
        />
      </div>
      <div className="flex flex-col gap-4 p-6 md:col-span-2 md:p-8">
        {project.caseStudy?.role && (
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">{project.caseStudy.role}</p>
        )}
        <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
        <p className="leading-relaxed text-slate-300">{project.summary}</p>
        <TagList tags={project.tags} />
        {link && (
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex items-center gap-1 self-start font-semibold text-accent hover:text-accent-strong"
          >
            Case study <ArrowIcon />
          </a>
        )}
      </div>
    </article>
  );
}
