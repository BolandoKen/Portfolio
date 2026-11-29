"use client";

import { FormEvent, useState } from "react";
import { socials } from "@/data/site";
import { Reveal } from "@/components/ui/reveal";
import layout from "@/styles/layout.module.css";
import styles from "./contact-form.module.css";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <section id="contact" className={`${layout.section} ${styles.section}`}>
      <Reveal className={`${layout.container} ${styles.inner}`}>
        <h2 className="display">Want to get in touch?</h2>
        <form onSubmit={handleSubmit} className={styles.form}>
          <label className={`body-small ${styles.field}`}>
            Name
            <input
              name="name"
              required
              placeholder="Enter your name"
              className={`body ${styles.input}`}
            />
          </label>
          <label className={`body-small ${styles.field}`}>
            Email
            <input
              name="email"
              type="email"
              required
              placeholder="Enter your email"
              className={`body ${styles.input}`}
            />
          </label>
          <label className={`body-small ${styles.field} ${styles.message}`}>
            Message
            <textarea
              name="message"
              required
              rows={5}
              placeholder="Enter your message"
              className={`body ${styles.input} ${styles.textarea}`}
            />
          </label>
          <button type="submit" className={`label ${styles.button}`}>
            Send
          </button>
          {sent ? (
            <p className={`body-small ${styles.note}`}>
              Thanks. This form is on the page for now and is not sending mail yet.
            </p>
          ) : null}
        </form>
        <ul className={styles.socials}>
          {socials.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={`body-small ${styles.link}`}
                target="_blank"
                rel="noreferrer"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
