"use client";

import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { categories } from "@/data/projects";
import { projectsByCategory } from "@/lib/projects";
import { useActiveSection } from "@/lib/use-active-section";
import { IntentLink } from "@/components/ui/intent-link";
import { Reveal } from "@/components/ui/reveal";
import { FeaturedCard } from "./featured-card";
import layout from "@/styles/layout.module.css";
import styles from "./work-index.module.css";

export function WorkIndex() {
  const caseStudies = projectsByCategory("Case Study");
  const activeSlug = useActiveSection(caseStudies.map((p) => p.slug));

  return (
    <section id="work" className={`${layout.section} ${styles.section}`}>
      <div className={`${layout.container} ${styles.layout}`}>
        <Reveal as="aside" className={styles.sidebar}>
          {categories.map((category) => (
            <div key={category} className={styles.group}>
              <h2 className="label">{category}</h2>
              <ul className={styles.list}>
                {projectsByCategory(category).map((project) => {
                  const isActive = activeSlug === project.slug;
                  return (
                    <li key={project.slug}>
                      {project.sections ? (
                        <IntentLink
                          href={`/projects/${project.slug}`}
                          aria-current={isActive ? "true" : undefined}
                          className={`index-item ${styles.link} ${isActive ? styles.active : ""}`}
                        >
                          {project.title}
                        </IntentLink>
                      ) : (
                        <span
                          aria-current={isActive ? "true" : undefined}
                          className={`index-item ${styles.muted} ${isActive ? styles.active : ""}`}
                        >
                          {project.title}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
            </Reveal>
        <div className={styles.cards}>
          {caseStudies.map((project) => {
            const isInteractive = Boolean(project.sections);

            // Virtual Tours gets its own featured layout
            if (project.cardImage) {
              return (
                <Reveal key={project.slug} className={styles.cardAnchor}>
                  <FeaturedCard project={project} />
                </Reveal>
              );
            }

            const card = (
              <article className={styles.card}>
                <div className={styles.cardHeader}>
                  <p className={`body-small ${styles.muted}`}>{project.category}</p>
                  <h3 className={`h1 ${styles.cardTitle}`}>{project.title}</h3>
                  <p className={`body-small ${styles.summary}`}>{project.summary}</p>
                </div>
                <div className={styles.mockupSlot} aria-hidden="true">
                  <span className="caption">{project.title} Mockup</span>
                </div>
                <div className={styles.cardFooter}>
                  <span className={`label ${styles.cardButton}`}>
                    <span>{isInteractive ? "View Case Study" : "Coming Soon"}</span>
                    {isInteractive && (
                      <ArrowRightIcon
                        width={18}
                        height={18}
                        className={styles.cardArrow}
                        aria-hidden="true"
                      />
                    )}
                  </span>
                </div>
              </article>
            );

            if (!isInteractive) {
              return (
                <Reveal key={project.slug} id={project.slug} className={styles.cardAnchor}>
                  {card}
                </Reveal>
              );
            }

            return (
              <Reveal key={project.slug} id={project.slug} className={styles.cardAnchor}>
                <IntentLink
                  href={`/projects/${project.slug}`}
                  className={styles.cardLink}
                >
                  {card}
                </IntentLink>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
