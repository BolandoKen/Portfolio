"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import type { Project, CaseStudySection, MediaPlaceholderType } from "@/data/projects";
import { withBasePath } from "@/lib/base-path";
import { useActiveSection } from "@/lib/use-active-section";
import { Reveal } from "@/components/ui/reveal";
import layout from "@/styles/layout.module.css";
import styles from "./case-study.module.css";

// ─── Media placeholder ───────────────────────────────────────

const TECH_STACK = [
  { label: "Figma", src: "/images/Logo/Figma_Logo.svg" },
  { label: "Next.js", src: "/images/Logo/Next.js_Logo.svg" },
  { label: "TypeScript", src: "/images/Logo/Typescript_Logo.svg" },
  { label: "CSS", src: "/images/Logo/CSS_Logo.svg" },
  { label: "Motion", src: "/images/Logo/FramerMotion_Logo.svg" },
];

function MediaPlaceholder({
  type,
  src,
  alt,
  label,
}: {
  type?: MediaPlaceholderType;
  src?: string;
  alt?: string;
  label?: string;
}) {
  if (type === "tech-stack") {
    return (
      <div className={styles.techStack}>
        {TECH_STACK.map((tech) => (
          <Image
            key={tech.label}
            src={withBasePath(tech.src)}
            alt={tech.label}
            width={80}
            height={80}
            className={styles.techLogo}
          />
        ))}
      </div>
    );
  }

  if (src) {
    const isVideo = src.endsWith(".webm") || src.endsWith(".mp4");
    return (
      <div className={styles.mediaFrame}>
        {isVideo ? (
          <video
            src={withBasePath(src)}
            aria-label={alt ?? label}
            autoPlay
            loop
            muted
            playsInline
            className={styles.mediaAsset}
          />
        ) : (
          <Image
            src={withBasePath(src)}
            alt={alt ?? label ?? ""}
            fill
            sizes="(max-width: 48rem) 100vw, 49.5rem"
            className={styles.mediaAsset}
          />
        )}
      </div>
    );
  }

  const aspectClass =
    type === "final"
      ? styles.mediaCardWide
      : styles.mediaCard;

  return (
    <div className={`${aspectClass}`} aria-hidden="true">
      <span className="caption">{label ?? type}</span>
    </div>
  );
}

// ─── Project goals grid ──────────────────────────────────────

function ProjectGoals({ section }: { section: CaseStudySection }) {
  if (!section.goals?.length) return null;
  return (
    <div className={styles.goalsGrid}>
      {section.goals.map((goal) => (
        <div key={goal.title} className={styles.goalCard}>
          <p className={`body-small ${styles.goalNumber}`}>{goal.number}</p>
          <h4 className={`h2 ${styles.goalTitle}`}>{goal.title}</h4>
          <p className={`body-small ${styles.goalBody}`}>{goal.body}</p>
        </div>
      ))}
    </div>
  );
}

// ─── Single section block ────────────────────────────────────

function SectionBlock({ section }: { section: CaseStudySection }) {
  return (
    <Reveal as="section" id={section.id} className={styles.block}>
      <p className={`body-small ${styles.eyebrow}`}>{section.eyebrow}</p>
      <h3 className={`h1 ${styles.blockTitle}`}>{section.title}</h3>
      <p className={`body-small ${styles.copy}`}>{section.body}</p>

      {/* Optional goals grid (Overview) */}
      {section.goals && (
        <>
          <h4 className={`h2 ${styles.goalsHeading}`}>Project Goals</h4>
          <ProjectGoals section={section} />
        </>
      )}

      {/* Optional role + responsibilities (Overview) */}
      {section.role && (
        <>
          <h4 className={`h2 ${styles.roleHeading}`}>My Role</h4>
          <p className={`body-small ${styles.copy}`}>{section.role}</p>
        </>
      )}

      {section.responsibilities && (
        <>
          <p className={`body-small ${styles.responsibilitiesLabel}`}>
            My responsibilities included:
          </p>
          <ul className={styles.responsibilities}>
            {section.responsibilities.map((item) => (
              <li key={item} className={`body-small ${styles.responsibilityItem}`}>
                {item}
              </li>
            ))}
          </ul>
        </>
      )}

      {/* Media showcase or placeholder */}
      {(section.mediaSrc || section.mediaType || section.mediaLabel) && (
        <MediaPlaceholder
          type={section.mediaType}
          src={section.mediaSrc}
          alt={section.mediaAlt}
          label={section.mediaLabel}
        />
      )}
    </Reveal>
  );
}

// ─── Case study root ─────────────────────────────────────────

export function CaseStudy({ project }: { project: Project }) {
  const sections = project.sections ?? [];
  const activeSection = useActiveSection(sections.map((s) => s.id));

  return (
    <article>
      {/* ── Hero ──────────────────────────────────────── */}
      <div className={`${layout.section} ${styles.heroWrapper}`}>
        <div className={`${layout.container} ${styles.heroInner}`}>
          <Link href="/#work" className={`body-small ${styles.mobileBackLink}`}>
            <ArrowLeftIcon width={18} height={18} aria-hidden="true" />
            <span>Back to Work</span>
          </Link>

          <header className={`${styles.heroText} ease-up`}>
            <p className={`body-small ${styles.eyebrow}`}>{project.category}</p>
            <h1 className={`hero ${styles.heroHeadline}`}>
              {project.cardHeadline ?? project.title}
            </h1>
            <p className={`body ${styles.heroSummary}`}>{project.summary}</p>
          </header>

          {project.heroImage && (
            <div className={`${styles.heroMedia} ease-up`}>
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

      {/* ── Body ──────────────────────────────────────── */}
      <div className={`${layout.section} ${styles.bodySection}`}>
        <div className={`${layout.container} ${styles.layout}`}>
          {/* Sidebar */}
          <Reveal as="aside" className={styles.sidebar} delay={100}>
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
          </Reveal>

          {/* Content */}
          <div className={styles.content}>
            {sections.map((section) => (
              <SectionBlock key={section.id} section={section} />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
