import Image from "next/image";
import { site } from "@/data/site";
import layout from "@/styles/layout.module.css";
import styles from "./hero.module.css";

export function Hero() {
  return (
    <section className={`${layout.section} ${styles.section}`}>
      <div className={`${layout.container} ${styles.inner}`}>
        <div className={`${styles.copy} ease-up`}>
          <h1 className="hero">
            {site.name} is a {site.role}
          </h1>
          <p className={`tagline ${styles.tagline}`}>{site.tagline}</p>
        </div>
        <Image
          src={site.portrait}
          alt={`Portrait of ${site.name}`}
          width={792}
          height={749}
          sizes="(max-width: 48rem) 100vw, 49.5rem"
          priority
          className={`${styles.portrait} ease-up`}
        />
      </div>
    </section>
  );
}
