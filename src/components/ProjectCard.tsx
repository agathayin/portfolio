import Image from "next/image";
import { Project, projectLink } from "@/data/projects";
import { TagList } from "./TagList";
import { ArrowIcon } from "./icons";

export function ProjectCard({ project }: { project: Project }) {
  const link = projectLink(project);
  const cta = project.kind === "work" ? "Case study" : "Live demo";

  const body = (
    <>
      <div className="relative aspect-[16/10] overflow-hidden bg-ink-800">
        <Image
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-lg font-semibold text-white">{project.title}</h3>
        <p className="text-sm leading-relaxed text-slate-300">{project.summary}</p>
        <TagList tags={project.tags} className="mt-auto pt-2" />
        {link && (
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent group-hover:text-accent-strong">
            {cta} <ArrowIcon />
          </span>
        )}
      </div>
    </>
  );

  const cls =
    "group flex h-full flex-col overflow-hidden rounded-xl border border-white/5 bg-ink-800/60 transition-colors hover:border-accent/40";

  if (!link) return <article className={cls}>{body}</article>;

  // Project links always open in a new tab, so they never navigate inside an iframe embed.
  return (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className={cls}>
      {body}
    </a>
  );
}
