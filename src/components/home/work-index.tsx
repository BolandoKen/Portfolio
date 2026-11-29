import Link from "next/link";
import { categories } from "@/data/projects";
import { projectsByCategory } from "@/lib/projects";
import layout from "@/styles/layout.module.css";
import styles from "./work-index.module.css";

export function WorkIndex() {
  return (
    <section id="work" className={`${layout.section} ${styles.section}`}>
      <div className={`${layout.container} ${styles.layout}`}>
        <aside className={styles.sidebar}>
          {categories.map((category) => (
            <div key={category} className={styles.group}>
              <h2 className="label">{category}</h2>
              <ul className={styles.list}>
                {projectsByCategory(category).map((project) => (
                  <li key={project.slug}>
                    {project.sections ? (
                      <Link
                        href={`/projects/${project.slug}`}
                        className={`index-item ${styles.link}`}
                      >
                        {project.title}
                      </Link>
                    ) : (
                      <span className={`index-item ${styles.muted}`}>{project.title}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </aside>
        <div className={styles.cards}>
          {projectsByCategory("Case Study").map((project) => {
            const card = (
              <article className={styles.card}>
                <p className={`body-small ${styles.muted}`}>{project.category}</p>
                <h3 className={`h1 ${styles.cardTitle}`}>{project.title}</h3>
                <p className={`body-small ${styles.summary}`}>{project.summary}</p>
              </article>
            );

            if (!project.sections) {
              return <div key={project.slug}>{card}</div>;
            }

            return (
              <Link key={project.slug} href={`/projects/${project.slug}`} className={styles.cardLink}>
                {card}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
