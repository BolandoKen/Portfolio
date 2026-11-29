<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Portfolio architecture

This site has two templates: the homepage (`src/app/page.tsx`) and the dynamic case study (`src/app/projects/[slug]/page.tsx`). Mobile and desktop render the same components.

- `src/app/` — routes and the root layout.
- `src/components/layout/` — shared navigation and contact.
- `src/components/home/` — homepage sections.
- `src/components/project/` — reusable case study components.
- `src/components/ui/` — shared controls, added only when a component is actually shared. Do not create the folder empty.
- `src/styles/tokens.css` — primitive and semantic design variables.
- `src/styles/typography.css` — reusable type classes. These names are independent of HTML heading levels.
- `src/styles/layout.module.css` — full-width section and padded inner container.
- `src/data/` — static site and project content.
- `src/lib/` — helpers such as base path and project lookup.
- `public/` — static assets.

Style a component with a CSS module. Keep content in `src/data/`. Do not add a dependency for styling.

GitHub Pages stays a static export: `output: "export"`, `trailingSlash: true`, production `basePath` of `/Portfolio`, and unoptimized images. `src/lib/base-path.ts` prefixes public asset paths. Do not turn Cache Components back on.

## Design tokens

`src/styles/tokens.css` is the only place for color, type, and spacing variables. Components reference those variables.

Primitive brand colors match the Figma Branding variables:

- `--color-offwhite` `#F7F7F7`
- `--color-white` `#FFFFFF`
- `--color-black` `#000000`
- `--color-grey` `#8E8E93`
- `--color-drop-shadow` `#363535` at 16% opacity

Semantic tokens point at primitives. `--color-text-primary` references `--color-black`. Add a new color only after it exists as a Figma variable and the current task asks for it.

`--color-drop-shadow` is color and opacity only. The Navbar in Figma uses that color with offset `0 20px`, blur `26px`, and spread `0`. Apply that geometry when implementing the navbar, not as part of the color token.

Poppins is `--font-primary`. Montserrat is `--font-secondary`. Body, Body Small, and Caption use Montserrat. Every other style uses Poppins. Sizes and weights are the `--size-*` and `--weight-*` variables. The root layout loads both families with `next/font/google`, which self-hosts the files during `next build` and works with the static export.

## Typography

Use the classes in `src/styles/typography.css`: `hero`, `display`, `h1`, `h2`, `body`, `body-small`, `label`, `caption`. Do not set font family, size, or weight in a component module.

Figma line height is Auto. The classes use `line-height: normal`. The Typography variable collection has one mode, and the mobile frames reuse these same styles, so there is no mobile size override. A later component pass can assign a different style at a breakpoint. It should not invent a second scale.

## Responsive layout

Sections use `layout.section` and span the viewport. Inner content uses `layout.container`, which is full width with `padding-inline: var(--space-inline)`. Do not set a fixed width on `html`, `body`, `main`, or a section. A max-width belongs on the text or media inside the container.

Prefer Grid and Flexbox. Avoid absolute positioning and horizontal overflow. Figma frame sizes (including 1280 and 402) are design frames, not page widths.
