"use client";

import { useState } from "react";
import Link from "next/link";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { nav } from "@/data/site";
import layout from "@/styles/layout.module.css";
import styles from "./site-header.module.css";

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      {nav.map((item) =>
        item.external ? (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`label ${styles.link}`}
            onClick={onNavigate}
          >
            {item.label}
          </a>
        ) : (
          <Link
            key={item.label}
            href={item.href}
            className={`label ${styles.link}`}
            onClick={onNavigate}
          >
            {item.label}
          </Link>
        ),
      )}
    </>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={`${styles.header} ease-up`}>
      <div className={`${layout.container} ${styles.bar}`}>
        <nav aria-label="Primary" className={styles.desktopNav}>
          <NavLinks />
        </nav>

        <div className={styles.mobileWrap}>
          <button
            type="button"
            className={styles.menuButton}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <XMarkIcon width={24} height={24} aria-hidden="true" />
            ) : (
              <Bars3Icon width={24} height={24} aria-hidden="true" />
            )}
          </button>

          {menuOpen && (
            <nav id="mobile-nav-menu" aria-label="Mobile" className={styles.mobileMenu}>
              <NavLinks onNavigate={() => setMenuOpen(false)} />
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
