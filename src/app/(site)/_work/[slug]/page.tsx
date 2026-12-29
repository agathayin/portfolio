import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { TagList } from "@/components/TagList";

// DISABLED: folder is "_work" (private, ignored by Next) because static export fails when
// generateStaticParams returns []. Rename the folder to "work" once a project has `caseStudy`.
//
// Native case-study pages for company projects (images + text, no code).
// A page is generated for every project in src/data/projects.ts that has a `caseStudy`.
const caseStudies = projects.filter((p) => p.caseStudy);

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = caseStudies.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const project = caseStudies.find((p) => p.slug === slug);
  if (!project?.caseStudy) notFound();
  const { role, period, body, gallery } = project.caseStudy;

  return (
    <article className="mx-auto max-w-4xl px-5 py-16 md:py-24">
      <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent">
        {role}
        {period ? ` · ${period}` : ""}
      </p>
      <h1 className="text-4xl font-bold text-white md:text-5xl">{project.title}</h1>
      <p className="mt-4 text-lg leading-relaxed text-slate-300">{project.summary}</p>
      <TagList tags={project.tags} className="mt-6" />
      <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-xl bg-ink-800">
        <Image src={project.image} alt={`Screenshot of ${project.title}`} fill sizes="(min-width: 896px) 896px, 100vw" className="object-cover object-top" />
      </div>
      <div className="mt-10 space-y-4 leading-relaxed text-slate-300">
        {body.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
      {gallery.length > 0 && (
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {gallery.map((src) => (
            <div key={src} className="relative aspect-[16/10] overflow-hidden rounded-xl bg-ink-800">
              <Image src={src} alt={`${project.title} screenshot`} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover object-top" />
            </div>
          ))}
        </div>
      )}
    </article>
  );
}
