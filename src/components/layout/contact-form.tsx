"use client";

import { FormEvent, useState } from "react";
import { site, socials } from "@/data/site";
import { Reveal } from "@/components/ui/reveal";
import layout from "@/styles/layout.module.css";
import styles from "./contact-form.module.css";

type FormStatus = "idle" | "submitting" | "sent" | "error";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

    if (!accessKey) {
      setStatus("error");
      setFeedback(
        `Form is not configured yet. Please email ${site.email} directly.`,
      );
      return;
    }

    setStatus("submitting");
    setFeedback("");

    const data = new FormData(form);
    data.append("access_key", accessKey);
    data.append("subject", `Portfolio inquiry from ${data.get("name")}`);

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        body: data,
      });
      const result = (await response.json()) as { success?: boolean; message?: string };

      if (response.ok && result.success) {
        form.reset();
        setStatus("sent");
        setFeedback("Thanks! Your message has been sent.");
      } else {
        setStatus("error");
        setFeedback(
          result.message ?? `Something went wrong. Please email ${site.email} directly.`,
        );
      }
    } catch {
      setStatus("error");
      setFeedback(
        `Network error. Please email ${site.email} directly.`,
      );
    }
  }

  return (
    <section id="contact" className={`${layout.section} ${styles.section}`}>
      <Reveal className={`${layout.container} ${styles.inner}`}>
        <h2 className="display">Want to get in touch?</h2>
        <form onSubmit={handleSubmit} className={styles.form}>
          <input
            type="checkbox"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            className={styles.honeypot}
            aria-hidden="true"
          />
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
          <button
            type="submit"
            disabled={status === "submitting"}
            className={`label ${styles.button}`}
          >
            {status === "submitting" ? "Sending..." : "Send"}
          </button>
          {feedback ? (
            <p
              role="status"
              aria-live="polite"
              className={`body-small ${styles.note}`}
            >
              {feedback}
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
