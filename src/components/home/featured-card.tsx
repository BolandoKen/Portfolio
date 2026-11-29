import Image from "next/image";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { IntentLink } from "@/components/ui/intent-link";
import { withBasePath } from "@/lib/base-path";
import type { Project } from "@/data/projects";
import styles from "./featured-card.module.css";

interface FeaturedCardProps {
  project: Project;
}

export function FeaturedCard({ project }: FeaturedCardProps) {
  const headline = project.cardHeadline ?? project.title;

  return (
    <IntentLink
      id={project.slug}
      href={`/projects/${project.slug}`}
      className={styles.link}
    >
      <article className={styles.card}>
        {/* Left column — text + button */}
        <div className={styles.content}>
          <p className={`body-small ${styles.category}`}>{project.category}</p>
          <h3 className={`display ${styles.headline}`}>{headline}</h3>
          <p className={`body-small ${styles.summary}`}>{project.summary}</p>
          <span className={`label ${styles.button}`}>
            Case Study
            <ArrowRightIcon width={18} height={18} aria-hidden="true" className={styles.arrow} />
          </span>
        </div>

        {/* Right column — laptop mockup */}
        {project.cardImage && (
          <div className={styles.media}>
            <Image
              src={withBasePath(project.cardImage)}
              alt={`${project.title} mockup`}
              fill
              sizes="(max-width: 48rem) 90vw, 45vw"
              className={styles.image}
            />
          </div>
        )}
      </article>
    </IntentLink>
  );
}
