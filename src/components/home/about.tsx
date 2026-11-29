import { about } from "@/lib/site";

export function About() {
  const [lead, ...rest] = about;

  return (
    <section id="about" className="mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-24">
      <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <article>
          <p className="text-xs tracking-wide text-muted uppercase">{lead.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight text-balance">
            {lead.title}
          </h2>
          <p className="mt-4 max-w-md text-sm leading-6 text-muted">{lead.body}</p>
        </article>
        <div className="flex flex-col gap-10">
          {rest.slice(0, 2).map((block) => (
            <article key={block.eyebrow}>
              <p className="text-xs tracking-wide text-muted uppercase">{block.eyebrow}</p>
              <h3 className="mt-2 text-xl font-medium tracking-tight">{block.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{block.body}</p>
            </article>
          ))}
        </div>
        <div className="flex flex-col gap-10">
          {rest.slice(2).map((block) => (
            <article key={block.eyebrow}>
              <p className="text-xs tracking-wide text-muted uppercase">{block.eyebrow}</p>
              <h3 className="mt-2 text-xl font-medium tracking-tight">{block.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{block.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
