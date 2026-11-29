import Link from "next/link";
import { categories, projectsByCategory } from "@/lib/projects";

export function WorkIndex() {
  return (
    <section id="work" className="mx-auto w-full max-w-6xl scroll-mt-24 px-6 pb-24">
      <div className="grid gap-12 md:grid-cols-[16rem_1fr]">
        <aside className="md:sticky md:top-24 md:self-start">
          {categories.map((category) => (
            <div key={category} className="mb-8">
              <h2 className="text-sm font-medium">{category}</h2>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                {projectsByCategory(category).map((project) => (
                  <li key={project.slug}>
                    {project.sections ? (
                      <Link href={`/projects/${project.slug}`} className="hover:text-foreground">
                        {project.title}
                      </Link>
                    ) : (
                      project.title
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </aside>
        <div className="flex flex-col gap-6">
          {projectsByCategory("Case Study").map((project) => {
            const card = (
              <article className="rounded-3xl border border-line bg-card p-8">
                <p className="text-xs tracking-wide text-muted uppercase">{project.category}</p>
                <h3 className="mt-3 text-2xl font-medium tracking-tight">{project.title}</h3>
                <p className="mt-3 max-w-xl text-sm leading-6 text-muted">{project.summary}</p>
              </article>
            );

            if (!project.sections) {
              return <div key={project.slug}>{card}</div>;
            }

            return (
              <Link key={project.slug} href={`/projects/${project.slug}`} className="block">
                {card}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
