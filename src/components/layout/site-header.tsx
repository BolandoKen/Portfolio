"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { nav } from "@/data/site";
import layout from "@/styles/layout.module.css";
import styles from "./site-header.module.css";

function NavLinks({
  onNavigate,
  linkClass,
  stagger = false,
}: {
  onNavigate?: () => void;
  linkClass: string;
  stagger?: boolean;
}) {
  return (
    <>
      {nav.map((item, index) => {
        const delayStyle = stagger
          ? { animationDelay: `${180 + index * 80}ms` }
          : undefined;
        const className = stagger
          ? `${linkClass} ease-up`
          : linkClass;

        return item.external ? (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className={className}
            style={delayStyle}
            onClick={onNavigate}
          >
            {item.label}
          </a>
        ) : (
          <Link
            key={item.label}
            href={item.href}
            className={className}
            style={delayStyle}
            onClick={onNavigate}
          >
            {item.label}
          </Link>
        );
      })}
    </>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className={styles.header}>
        <div className={`${layout.container} ${styles.bar} ease-up`}>
          <nav aria-label="Primary" className={styles.desktopNav}>
            <NavLinks linkClass={`label ${styles.link}`} />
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
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className={styles.mobileOverlay}>
          <nav id="mobile-nav-menu" aria-label="Mobile" className={styles.mobileNav}>
            <NavLinks
              linkClass={`h1 ${styles.mobileLink}`}
              stagger
              onNavigate={() => setMenuOpen(false)}
            />
          </nav>
        </div>
      )}
    </>
  );
}
