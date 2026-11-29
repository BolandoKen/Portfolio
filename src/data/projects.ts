export const categories = [
  "Case Study",
  "Branding & Identity",
  "Graphic Design",
  "Technical Exploration",
] as const;

export type ProjectCategory = (typeof categories)[number];

// ─── Section sub-types ───────────────────────────────────────

/** A numbered goal card inside the Overview section. */
export type ProjectGoal = {
  number: string;
  title: string;
  body: string;
};

/**
 * What type of media placeholder this section needs.
 * "redesign"   → 16/9 showcase (pages grid)
 * "interaction"→ 16/9 showcase (parallax/motion)
 * "tech-stack" → tech logo row
 * "final"      → 16/9 laptop/device showcase
 */
export type MediaPlaceholderType =
  | "redesign"
  | "interaction"
  | "tech-stack"
  | "final";

export type CaseStudySection = {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  /** Additional paragraph(s) below the main body. */
  bodyExtra?: string;
  /** Numbered goal cards rendered in a 2-col grid on desktop. */
  goals?: ProjectGoal[];
  /** Role paragraph — rendered after goals. */
  role?: string;
  /** Bullet list items rendered after the role paragraph. */
  responsibilities?: string[];
  /** Drives a media placeholder block below the section copy. */
  mediaType?: MediaPlaceholderType;
  /** Path relative to /public for a showcase image or .webm/.mp4 video. */
  mediaSrc?: string;
  /** Accessible description for showcase media. */
  mediaAlt?: string;
  /** Fallback label used when mediaType is absent. */
  mediaLabel?: string;
};

// ─── Project ─────────────────────────────────────────────────

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  /** Headline shown on the featured card instead of the project title. */
  cardHeadline?: string;
  /** Image shown in the featured card mockup slot. Path relative to /public. */
  cardImage?: string;
  /** Image shown in the case study hero. Path relative to /public. */
  heroImage?: string;
  sections?: CaseStudySection[];
};

// ─── Projects ────────────────────────────────────────────────

export const projects: Project[] = [
  {
    slug: "virtual-tours",
    title: "Virtual Tours",
    category: "Case Study",
    cardHeadline: "Making Every Space Explorable From Anywhere.",
    cardImage: "/images/VirtualTours_Card_Laptop.webp",
    heroImage: "/images/VirtualTours_Hero_Laptop.webp",
    summary:
      "A website redesign focused on a more immersive and refined digital experience.",
    sections: [
      {
        id: "overview",
        eyebrow: "Overview",
        title: "About Virtual Tours",
        body: "Virtual Tours is a Philippine-based company specializing in immersive, interactive virtual tours for real estate properties. Since 2019, as a Google Street View–Trusted Photographer, the company has helped businesses make their spaces accessible through digital experiences.",
        goals: [
          {
            number: "1.",
            title: "Visual Identity",
            body: "Create a cohesive visual language that reflects the premium, immersive nature of the company's services — through typography, color, and refined layouts.",
          },
          {
            number: "2.",
            title: "Immersive Experience",
            body: "Design layouts and interactions that communicate depth and exploration — using parallax motion, animated elements, and layered compositions.",
          },
          {
            number: "3.",
            title: "User Experience",
            body: "Improve content hierarchy and navigation clarity so users can quickly understand and access the company's services.",
          },
        ],
        role: "I was the sole designer and developer on this project. I handled everything from visual direction and UI design to frontend development and deployment.",
        responsibilities: [
          "UX and UI design in Figma",
          "Motion and interaction design",
          "Frontend development with Next.js",
          "Deployment via Netlify",
        ],
      },
      {
        id: "challenge",
        eyebrow: "The Challenge",
        title: "An Immersive Service, A Static Experience.",
        body: "The existing website no longer reflected the company's direction. Its outdated content, inconsistent visuals, and rigid layouts failed to communicate the premium and immersive nature of its services. The challenge was to create a more cohesive visual experience while introducing the movement and interactivity expected from a company built around virtual exploration.",
      },
      {
        id: "direction",
        eyebrow: "Design Direction",
        title: "Balancing Luxury With Immersion.",
        body: "The visual direction combined minimalism, refined layouts, and immersive imagery to better reflect the company's services. I focused on creating a cohesive visual language through intentional typography, stronger content hierarchy, and layered compositions.",
      },
      {
        id: "redesign",
        eyebrow: "The Redesign",
        title: "A Cohesive Experience Across Every Page.",
        body: "The redesign retained the website's core structure while reworking its visual presentation and overall experience. Each page was designed to feel more cohesive, with clearer content hierarchy, refined layouts, and a consistent visual language across Home, About, Services, and Contact.",
        mediaType: "redesign",
        mediaSrc: "/images/Video/Redesign_Demo.webm",
        mediaAlt: "Virtual Tours redesigned pages walkthrough",
      },
      {
        id: "interaction",
        eyebrow: "Interaction Design",
        title: "Bringing Depth and Movement to the Interface.",
        body: "The hero sections feature a mouse-responsive parallax effect, where background, text, and foreground layers move at different speeds. Combined with animated backgrounds, adaptive navigation, and hover interactions, these details bring more depth and responsiveness to the interface.",
        mediaType: "interaction",
        mediaSrc: "/images/Video/Interaction_Demo.webm",
        mediaAlt: "Virtual Tours parallax and interaction demo",
      },
      {
        id: "development",
        eyebrow: "Development",
        title: "From Design to Development.",
        body: "With the approved Figma designs as a reference, I independently developed the website using Next.js and custom CSS. Framer Motion brought the interactive elements to life. The work covered page layouts, animations, navigation behaviors, and reusable interface elements.",
        mediaType: "tech-stack",
      },
      {
        id: "final",
        eyebrow: "Final Experience",
        title: "A New Digital Presence.",
        body: "The redesigned website was deployed through Netlify and made publicly accessible. It brought together a more cohesive visual identity, refined layouts, and interactive elements to better represent the company's services.",
        mediaType: "final",
        mediaSrc: "/images/Final_Design.webp",
        mediaAlt: "Virtual Tours final website experience on laptop",
      },
      {
        id: "reflection",
        eyebrow: "Reflection",
        title: "Exploring Beyond the Familiar.",
        body: "Working on Virtual Tours pushed me to explore interaction techniques I hadn't implemented before, particularly layered parallax and motion-driven interfaces. Completing the project within two weeks strengthened my ability to translate visual concepts into functional experiences. One area I'd revisit is the mobile experience, which wasn't completed within the original timeline.",
      },
    ],
  },
  {
    slug: "badian-circuit-map",
    title: "Badian Circuit Map",
    category: "Case Study",
    summary: "Case study coming next.",
  },
  {
    slug: "registar-odr",
    title: "Registar-ODR",
    category: "Case Study",
    summary: "Case study coming next.",
  },
  {
    slug: "orderoo",
    title: "Orderoo",
    category: "Case Study",
    summary: "Case study coming next.",
  },
  {
    slug: "simple-student-request-system",
    title: "Simple Student Request System",
    category: "Branding & Identity",
    summary: "Project page coming next.",
  },
  {
    slug: "mx-ccs-branding",
    title: "Mx. CCS Branding",
    category: "Graphic Design",
    summary: "Project page coming next.",
  },
  {
    slug: "phoenix-quest-teaser",
    title: "Phoenix Quest Teaser",
    category: "Graphic Design",
    summary: "Project page coming next.",
  },
  {
    slug: "poblikasan-2026",
    title: "Poblikasan 2026 Branding",
    category: "Graphic Design",
    summary: "Project page coming next.",
  },
  {
    slug: "ste-higayon-merch",
    title: "STE Higayon Merch",
    category: "Graphic Design",
    summary: "Project page coming next.",
  },
  {
    slug: "mobile-ui-classification",
    title: "Mobile UI Classification",
    category: "Technical Exploration",
    summary: "Project page coming next.",
  },
];
