"use client";

import { useState } from "react";
import Link from "next/link";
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
    <header className={styles.header}>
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
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {menuOpen ? (
                <>
                  <path d="M18 6L6 18" />
                  <path d="M6 6l12 12" />
                </>
              ) : (
                <>
                  <path d="M4 6h16" />
                  <path d="M4 12h16" />
                  <path d="M4 18h16" />
                </>
              )}
            </svg>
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
