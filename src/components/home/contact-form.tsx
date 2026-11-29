"use client";

import { FormEvent, useState } from "react";
import { socials } from "@/lib/site";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <section id="contact" className="mx-auto w-full max-w-6xl scroll-mt-24 px-6 pb-28">
      <div className="mx-auto max-w-xl">
        <h2 className="text-3xl font-medium tracking-tight">Want to get in touch?</h2>
        <form onSubmit={handleSubmit} className="mt-8 grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-2 text-sm">
            Name
            <input
              name="name"
              required
              placeholder="Enter your name"
              className="h-11 rounded-xl border border-line bg-card px-4"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm">
            Email
            <input
              name="email"
              type="email"
              required
              placeholder="Enter your email"
              className="h-11 rounded-xl border border-line bg-card px-4"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm sm:col-span-2">
            Message
            <textarea
              name="message"
              required
              rows={5}
              placeholder="Enter your message"
              className="rounded-xl border border-line bg-card px-4 py-3"
            />
          </label>
          <button
            type="submit"
            className="h-12 rounded-full bg-foreground px-6 text-sm text-background sm:col-span-2 sm:w-fit"
          >
            Send
          </button>
          {sent ? (
            <p className="text-sm text-muted sm:col-span-2">
              Thanks. This form is on the page for now and is not sending mail yet.
            </p>
          ) : null}
        </form>
        <ul className="mt-8 flex flex-wrap gap-4 text-sm text-muted">
          {socials.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="hover:text-foreground" target="_blank" rel="noreferrer">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
