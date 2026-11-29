import Link from "next/link";
import type { Project } from "@/lib/projects";

export function CaseStudy({ project }: { project: Project }) {
  const sections = project.sections ?? [];

  return (
    <article className="mx-auto grid w-full max-w-6xl gap-16 px-6 py-16 md:grid-cols-[16rem_1fr]">
      <aside className="md:sticky md:top-24 md:self-start">
        <Link href="/#work" className="text-sm text-muted hover:text-foreground">
          Back
        </Link>
        <p className="mt-6 text-xs tracking-wide text-muted uppercase">{project.title}</p>
        <h1 className="mt-2 text-2xl font-medium tracking-tight">Project overview</h1>
        <ul className="mt-6 space-y-2 text-sm text-muted">
          {sections.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`} className="hover:text-foreground">
                {section.eyebrow}
              </a>
            </li>
          ))}
        </ul>
      </aside>
      <div className="flex flex-col gap-16">
        <header>
          <p className="text-xs tracking-wide text-muted uppercase">{project.category}</p>
          <h2 className="mt-3 max-w-2xl text-4xl font-medium tracking-tight text-balance">
            Making every space explorable from anywhere.
          </h2>
          <p className="mt-4 max-w-xl text-muted">{project.summary}</p>
        </header>
        {sections.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-24 max-w-2xl">
            <p className="text-xs tracking-wide text-muted uppercase">{section.eyebrow}</p>
            <h3 className="mt-3 text-2xl font-medium tracking-tight">{section.title}</h3>
            <p className="mt-4 text-sm leading-7 text-muted">{section.body}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
