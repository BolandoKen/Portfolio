"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import type { Project } from "@/data/projects";
import { withBasePath } from "@/lib/base-path";
import { useActiveSection } from "@/lib/use-active-section";
import layout from "@/styles/layout.module.css";
import styles from "./case-study.module.css";

export function CaseStudy({ project }: { project: Project }) {
  const sections = project.sections ?? [];
  const activeSection = useActiveSection(sections.map((s) => s.id));

  return (
    <article>
      {/* ── Hero ────────────────────────────────────────── */}
      <div className={`${layout.section} ${styles.heroWrapper}`}>
        <div className={`${layout.container} ${styles.heroInner}`}>
          <Link href="/#work" className={`body-small ${styles.mobileBackLink}`}>
            <ArrowLeftIcon width={18} height={18} aria-hidden="true" />
            <span>Back to Work</span>
          </Link>

          {/* text block */}
          <header className={styles.heroText}>
            <p className={`body-small ${styles.eyebrow}`}>{project.category}</p>
            <h1 className={`hero ${styles.heroHeadline}`}>
              {project.cardHeadline ?? project.title}
            </h1>
            <p className={`body ${styles.heroSummary}`}>{project.summary}</p>
          </header>

          {/* hero image */}
          {project.heroImage && (
            <div className={styles.heroMedia}>
              <Image
                src={withBasePath(project.heroImage)}
                alt={`${project.title} hero mockup`}
                fill
                sizes="(max-width: 48rem) 90vw, 70vw"
                className={styles.heroImage}
                priority
              />
            </div>
          )}
        </div>
      </div>

      {/* ── Body (sidebar + sections) ────────────────────── */}
      <div className={`${layout.section} ${styles.bodySection}`}>
        <div className={`${layout.container} ${styles.layout}`}>
          <aside className={styles.sidebar}>
            <Link href="/#work" className={`body-small ${styles.backLink}`}>
              <ArrowLeftIcon width={18} height={18} aria-hidden="true" />
              <span>Back</span>
            </Link>
            <p className={`caption ${styles.project}`}>{project.title}</p>
            <h2 className={`label ${styles.overview}`}>Project overview</h2>
            <ul className={styles.list}>
              {sections.map((section) => {
                const isActive = activeSection === section.id;
                return (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      aria-current={isActive ? "location" : undefined}
                      className={`body-small ${styles.link} ${isActive ? styles.active : ""}`}
                    >
                      {section.eyebrow}
                    </a>
                  </li>
                );
              })}
            </ul>
          </aside>

          <div className={styles.content}>
            {sections.map((section) => (
              <section key={section.id} id={section.id} className={styles.block}>
                <p className={`body-small ${styles.eyebrow}`}>{section.eyebrow}</p>
                <h3 className={`h1 ${styles.blockTitle}`}>{section.title}</h3>
                <p className={`body-small ${styles.copy}`}>{section.body}</p>
                {section.mediaLabel && (
                  <div className={styles.mediaCard} aria-hidden="true">
                    <span className="caption">{section.mediaLabel}</span>
                  </div>
                )}
              </section>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
