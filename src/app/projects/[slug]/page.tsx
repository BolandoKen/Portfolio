import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/project/case-study";
import { ContactForm } from "@/components/layout/contact-form";
import { projects } from "@/data/projects";
import { getProject } from "@/lib/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects
    .filter((project) => project.sections)
    .map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: "Project" };
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project?.sections) {
    notFound();
  }

  return (
    <main>
      <CaseStudy project={project} />
      <ContactForm />
    </main>
  );
}
