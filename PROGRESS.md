# Progress

Phase: architecture, design tokens, typography, and responsive layout foundations.

Status: this phase is complete. Do not start navbar, hero, or project-card redesign from this file.

## Completed

- Homepage and case study routes share one component tree. Case studies live in `src/components/project/`. Contact and navigation live in `src/components/layout/`. Homepage sections live in `src/components/home/`.
- Content lives in `src/data/`. Lookup helpers live in `src/lib/`.
- Stale copies were removed: `src/components/home/contact-form.tsx`, `src/components/projects/case-study.tsx`, and `src/lib/site.ts`.
- Component styling uses CSS modules. Tailwind is no longer a dependency.
- `src/styles/tokens.css` holds the Branding colors, `text-primary`, Poppins and Montserrat families, and the type sizes and weights.
- `src/styles/typography.css` exposes `hero`, `display`, `h1`, `h2`, `body`, `body-small`, `label`, and `caption`. Line height is `normal` because Figma uses Auto.
- `next/font/google` self-hosts Poppins (500, 600, 700, 800) and Montserrat (400, 500). The production export includes those font files.
- Sections are full width. `layout.container` only adds responsive inline padding. Copy and media max-widths stay inside that container.
- The Figma Typography collection has one mode. Mobile frames reuse the same text styles, so no mobile font-size override was added.
- `AGENTS.md` documents the architecture, tokens, type classes, and layout rules.
- `npm run build` succeeds with `output: "export"`. Pages are `out/index.html` and `out/projects/virtual-tours/index.html`. Production links and images use `/Portfolio`. `.github/workflows/deploy.yml` still deploys `out/` and adds `.nojekyll`.

## Missing or unused Figma values

These were read from the Figma file and intentionally left out of the CSS.

- `Branding/drop-shadow` is only color `#363535` at 16% opacity (`--color-drop-shadow`). The Navbar component uses offset `0 20px`, blur `26px`, and spread `0`. Apply that when the navbar is implemented.
- Desktop Home title is 64px Poppins ExtraBold with Auto line height, but it is not linked to the Hero text style. The metrics match Hero, which is what the page uses.
- Desktop Home tagline is 34px Montserrat Medium with Auto line height. It is not a text style or a typography variable.
- Project names in the desktop index are 14px Poppins Regular. They are not a text style. Body Small is 14px Montserrat Regular.
- Mobile Home uses the Display style (32px) for the title. That is a different style assignment, not a second type scale.
- `Brand Colors/Blue` exists in Figma (`#00284B`) and is unused here. `Brand Colors/Black` and `Brand Colors/White` duplicate the Branding black and white variables.
- The `1. Main` collection (1440×810 frame size and parallax values) belongs to a Figma prototype, not this site.

## Still out of scope

- Redesign of the navbar, hero, logo strip, about section, project cards, and case study layout.
- Wiring the navbar drop shadow.
- Making the contact form send mail. It still only confirms on the page.
- Creating Cursor skills.
