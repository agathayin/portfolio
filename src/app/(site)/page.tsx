import Link from "next/link";
import { featuredProjects, workProjects } from "@/data/projects";
import { site } from "@/data/site";
import { ProjectCard } from "@/components/ProjectCard";
import { WorkCard } from "@/components/WorkCard";
import { SkillChips } from "@/components/SkillChips";
import { SocialLinks } from "@/components/SocialLinks";
import { ArrowIcon, MailIcon } from "@/components/icons";

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-10">
      <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent">{eyebrow}</p>
      <h2 className="text-3xl font-bold text-white md:text-4xl">{title}</h2>
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-gradient-radial from-sky-500/10 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-6xl px-5 py-24 md:py-36">
          <p className="mb-4 text-sm font-semibold text-mist">Hi, I&apos;m</p>
          <h1 className="text-5xl font-bold tracking-tight text-white md:text-7xl">{site.name}</h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-slate-300 md:text-2xl">{site.role}</p>
          <p className="mt-4 max-w-2xl leading-relaxed text-mist">
            I take products from design to deployment, from React and Next.js interfaces to Node and MongoDB
            back ends, with close attention to detail on desktop and mobile.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/projects"
              className="rounded-full bg-accent px-6 py-3 font-semibold text-ink-900 transition-colors hover:bg-accent-strong"
            >
              View projects
            </Link>
            <a
              href="#contact"
              className="rounded-full border border-white/20 px-6 py-3 font-semibold text-white transition-colors hover:border-white/50"
            >
              Contact
            </a>
            <SocialLinks className="ml-2" />
          </div>
        </div>
      </section>

      {/* About + skills */}
      <section id="about" className="scroll-mt-20 bg-ink-950/40">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2">
          <div>
            <SectionHeading eyebrow="About" title="Design-minded engineer" />
            <div className="space-y-4 leading-relaxed text-slate-300">
              <p>
                I studied media and interactive design before moving into engineering, so I care about how a product
                feels as much as how it works. My experience across UI/UX design and the full JavaScript stack lets
                me carry a project from concept to completion.
              </p>
              <p>
                I enjoy collaborative teams and building interfaces that are intuitive, accessible and quick on every
                screen size.
              </p>
            </div>
          </div>
          <div className="md:pt-16">
            <SkillChips />
          </div>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="scroll-mt-20">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <SectionHeading eyebrow="Work" title="Products I've built for teams" />
          <div className="space-y-8">
            {workProjects.map((p) => (
              <WorkCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured */}
      <section id="projects" className="scroll-mt-20 bg-ink-950/40">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Projects" title="Featured builds" />
            <Link
              href="/projects"
              className="mb-10 inline-flex items-center gap-1 font-semibold text-accent hover:text-accent-strong"
            >
              All projects <ArrowIcon />
            </Link>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((p) => (
              <li key={p.slug}>
                <ProjectCard project={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-20">
        <div className="mx-auto max-w-3xl px-5 py-24 text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent">Contact</p>
          <h2 className="text-3xl font-bold text-white md:text-4xl">Let&apos;s work together</h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-slate-300">
            Have a question, a role, or a project in mind? My inbox is open.
          </p>
          <a
            href={`mailto:${site.email}`}
            target="_top"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-ink-900 transition-colors hover:bg-accent-strong"
          >
            <MailIcon /> {site.email}
          </a>
          <SocialLinks className="mt-6 justify-center" />
        </div>
      </section>
    </>
  );
}
