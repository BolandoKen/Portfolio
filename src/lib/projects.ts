import {
  projects,
  type ProjectCategory,
} from "@/data/projects";

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function projectsByCategory(category: ProjectCategory) {
  return projects.filter((project) => project.category === category);
}
