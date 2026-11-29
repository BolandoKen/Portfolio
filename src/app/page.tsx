import { About } from "@/components/home/about";
import { ContactForm } from "@/components/home/contact-form";
import { Hero } from "@/components/home/hero";
import { LogoStrip } from "@/components/home/logo-strip";
import { WorkIndex } from "@/components/home/work-index";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <LogoStrip />
      <About />
      <WorkIndex />
      <ContactForm />
    </main>
  );
}
