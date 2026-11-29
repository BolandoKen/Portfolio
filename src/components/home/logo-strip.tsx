import Image from "next/image";
import { logos } from "@/data/site";
import { Reveal } from "@/components/ui/reveal";
import layout from "@/styles/layout.module.css";
import styles from "./logo-strip.module.css";

export function LogoStrip() {
  return (
    <section aria-label="Selected clients" className={`${layout.section} ${styles.section}`}>
        <Reveal>
          <ul className={`${layout.container} ${styles.list}`}>
            {logos.map((logo) => (
              <li key={logo.name} className={`body-small ${styles.item}`}>
                {logo.src ? (
                  <Image
                    src={logo.src}
                    alt={logo.name}
                    width={152}
                    height={52}
                    className={styles.logo}
                  />
                ) : (
                  logo.name
                )}
              </li>
            ))}
          </ul>
        </Reveal>
    </section>
  );
}
