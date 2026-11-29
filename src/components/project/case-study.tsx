import Link from "next/link";
import type { Project } from "@/data/projects";
import layout from "@/styles/layout.module.css";
import styles from "./case-study.module.css";

export function CaseStudy({ project }: { project: Project }) {
  const sections = project.sections ?? [];

  return (
    <article className={layout.section}>
      <div className={`${layout.container} ${styles.layout}`}>
        <aside className={styles.sidebar}>
          <Link href="/#work" className={`body-small ${styles.link}`}>
            Back
          </Link>
          <p className={`caption ${styles.project}`}>{project.title}</p>
          <h1 className={`label ${styles.overview}`}>Project overview</h1>
          <ul className={styles.list}>
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className={`body-small ${styles.link}`}>
                  {section.eyebrow}
                </a>
              </li>
            ))}
          </ul>
        </aside>
        <div className={styles.content}>
          <header>
            <p className={`body-small ${styles.eyebrow}`}>{project.category}</p>
            <h2 className={`hero ${styles.headline}`}>
              Making every space explorable from anywhere.
            </h2>
            <p className={`body ${styles.summary}`}>{project.summary}</p>
          </header>
          {sections.map((section) => (
            <section key={section.id} id={section.id} className={styles.block}>
              <p className={`body-small ${styles.eyebrow}`}>{section.eyebrow}</p>
              <h3 className={`h1 ${styles.blockTitle}`}>{section.title}</h3>
              <p className={`body-small ${styles.copy}`}>{section.body}</p>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
