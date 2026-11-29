import Link from "next/link";
import { nav, site } from "@/data/site";
import layout from "@/styles/layout.module.css";
import styles from "./site-header.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={`${layout.container} ${styles.bar}`}>
        <Link href="/" className="label">
          {site.name}
        </Link>
        <nav className={styles.nav}>
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className={`body-small ${styles.link}`}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
