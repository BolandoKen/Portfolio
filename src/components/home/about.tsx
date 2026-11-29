import { about } from "@/data/site";
import { Reveal } from "@/components/ui/reveal";
import layout from "@/styles/layout.module.css";
import styles from "./about.module.css";

export function About() {
  const [lead, ...rest] = about;

  return (
    <section id="about" className={`${layout.section} ${styles.section}`}>
      <div className={`${layout.container} ${styles.grid}`}>
        <Reveal as="article">
          <p className={`body-small ${styles.eyebrow}`}>{lead.eyebrow}</p>
          <h2 className={`display ${styles.title}`}>{lead.title}</h2>
          <p className={`body-small ${styles.body}`}>{lead.body}</p>
        </Reveal>
        <div className={styles.column}>
          {rest.slice(0, 2).map((block, index) => (
            <Reveal as="article" key={block.eyebrow} delay={(index + 1) * 80}>
              <p className={`body-small ${styles.eyebrow}`}>{block.eyebrow}</p>
              <h3 className={`h2 ${styles.heading}`}>{block.title}</h3>
              <p className={`body-small ${styles.body}`}>{block.body}</p>
            </Reveal>
          ))}
        </div>
        <div className={styles.column}>
          {rest.slice(2).map((block, index) => (
            <Reveal as="article" key={block.eyebrow} delay={(index + 1) * 80}>
              <p className={`body-small ${styles.eyebrow}`}>{block.eyebrow}</p>
              <h3 className={`h2 ${styles.heading}`}>{block.title}</h3>
              <p className={`body-small ${styles.body}`}>{block.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
