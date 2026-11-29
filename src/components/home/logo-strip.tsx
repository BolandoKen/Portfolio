import Image from "next/image";
import { logos } from "@/lib/site";

export function LogoStrip() {
  return (
    <section aria-label="Selected clients" className="border-y border-line">
      <ul className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-center gap-12 px-6 py-10">
        {logos.map((logo) => (
          <li key={logo.name} className="text-sm tracking-wide text-muted">
            {logo.src ? (
              <Image
                src={logo.src}
                alt={logo.name}
                width={152}
                height={52}
                className="h-8 w-auto"
              />
            ) : (
              logo.name
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
