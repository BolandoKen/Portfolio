import Image from "next/image";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 pt-24 pb-16">
      <div className="max-w-3xl">
        <h1 className="text-4xl font-medium tracking-tight text-balance sm:text-6xl">
          {site.name} is a {site.role}
        </h1>
        <p className="mt-6 text-lg text-muted">{site.tagline}</p>
      </div>
      <Image
        src={site.portrait}
        alt={`Portrait of ${site.name}`}
        width={792}
        height={749}
        priority
        className="h-auto w-full max-w-3xl rounded-2xl object-cover"
      />
    </section>
  );
}
