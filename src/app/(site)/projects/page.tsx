import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { ProjectFilter } from "@/components/ProjectFilter";

export const metadata: Metadata = {
  title: "Projects",
  description: "Work case studies, React/Next.js builds and earlier JavaScript and creative-coding projects.",
};

export default function ProjectsPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
      <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent">Projects</p>
      <h1 className="text-4xl font-bold text-white md:text-5xl">Everything I&apos;ve built</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-slate-300">
        Work for companies, recent React and Next.js builds, and earlier vanilla JavaScript and P5.js experiments.
      </p>
      <div className="mt-12">
        <ProjectFilter projects={projects} />
      </div>
    </section>
  );
}
