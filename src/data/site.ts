import { withBasePath } from "@/lib/base-path";

export const site = {
  name: "Jan Bolando",
  title: "Jan Bolando — Frontend Developer & Designer",
  description:
    "Philippine-based frontend developer and designer. UI/UX, product design, and visual identity.",
  role: "Frontend Developer & Designer",
  tagline: "Philippine-based. UI/UX. Creative.",
  email: "kenofficial2005@gmail.com",
  portrait: withBasePath("/images/profile.png"),
} as const;

export type NavItem = {
  href: string;
  label: string;
  external?: boolean;
};

export const nav: readonly NavItem[] = [
  { href: "/", label: "Kin Bolando" },
  { href: "/#work", label: "Work" },
  { href: "https://www.linkedin.com/in/jan-atkinson-bolando-466bb92ba/", label: "LinkedIn", external: true },
  { href: "/#contact", label: "Get In Touch" },
];

export const logos = [
  { name: "Mata Technologies", src: withBasePath("/images/Logo/MataTechnologies_Logo.svg") },
  { name: "Kinote", src: withBasePath("/images/Logo/Kinote_Text_Logo_Horizontal.svg") },
  { name: "Malowas", src: null },
] as const;

export type AboutBlock = {
  eyebrow: string;
  title: string;
  body: string;
};

export const about: AboutBlock[] = [
  {
    eyebrow: "Product Design & Development",
    title: "From interface design to working products.",
    body: "Designed and developed digital products across web and mobile, combining user experience, interface design, and frontend implementation.",
  },
  {
    eyebrow: "Professional Experience",
    title: "Building products with a real team.",
    body: "Worked as a Frontend Developer Intern at Mata Technologies, contributing to web product development and interface redesign.",
  },
  {
    eyebrow: "Brand & Visual Identity",
    title: "Building brand identities.",
    body: "Developed three brand identity systems, translating concepts into cohesive visual languages across different applications.",
  },
  {
    eyebrow: "Independent Design Practice",
    title: "Designing for 30+ clients.",
    body: "Since 2022, I've collaborated with clients across different industries, delivering visual identities, graphic design, and digital content.",
  },
  {
    eyebrow: "Intelligent Systems",
    title: "Exploring AI & interface intelligence.",
    body: "Working with Vision Transformers and Convolutional Neural Networks to classify mobile application interfaces across 20 UI categories.",
  },
];

export const socials = [
  { label: "Instagram", href: "https://www.instagram.com/keyy_note/" },
  { label: "GitHub", href: "https://github.com/BolandoKen" },
  { label: "Email", href: "mailto:kenofficial2005@gmail.com" },
] as const;
