---
name: web-performance
description: Audit and optimize Next.js static-export portfolios for Core Web Vitals, Lighthouse performance, asset loading, client JS budget, GPU-friendly animations, and zero layout shift while preserving GitHub Pages compatibility.
---

# Web Performance Audit & Optimization

Use this skill to audit and optimize a Next.js portfolio (including `output: "export"` static builds for GitHub Pages) without sacrificing visual fidelity, accessibility, responsiveness, or introducing unnecessary dependencies.

## 1. Audit Before Changing Anything

Before editing code, measure and inspect what already exists:

1. **Configuration & Routing**
   - Check `next.config.ts` (`output: "export"`, `trailingSlash`, `images.unoptimized`, `basePath`).
   - Check `src/app/layout.tsx` for `next/font/google` weights/subsets and `display: "swap"`.
2. **Asset Inventory**
   - Run `find public -type f -exec ls -lh {} +` to identify oversized PNGs, unoptimized JPEGs, or large `.webm`/`.mp4` videos.
   - Check pixel dimensions vs. rendered dimensions (`sips -g pixelWidth -g pixelHeight ...`).
3. **Bundle & Output Size**
   - Run `npm run build` and inspect `out/` and `out/_next/static/` sizes (`du -sh out out/_next/static`).
   - Check client components (`"use client"`) to ensure server components remain the default where interactivity is not needed.
4. **Core Web Vitals & Lighthouse**
   - When Chrome/Lighthouse is available, run `npx lighthouse <url> --only-categories=performance,accessibility,best-practices --output=json` on both desktop and mobile presets.
   - Check LCP element, CLS contributors, INP/TBT, and unused JS/network waterfalls.

## 2. Optimization Checklist

### Navigation & Intent-Based Prefetching
- Keep Next.js `<Link>` for client-side navigation.
- Avoid prefetching every off-screen project link on viewport entry when a work index has multiple cards/links.
- Use `prefetch={false}` on secondary/card links and trigger `router.prefetch(href)` on `onMouseEnter` / `onFocus` (intent-based prefetching) to eliminate redundant payload fetches while keeping navigation instant.

### Responsive Images & Prioritized Loading
- Prefer WebP/AVIF for raster photos and mockups; keep SVGs for crisp logos/icons.
- Always provide accurate `sizes` on responsive `<Image>` components so the browser allocates the right resource.
- Set `priority` (which sets `fetchPriority="high"` and disables lazy loading) **only** on the single above-the-fold LCP image per route (e.g., homepage hero portrait, case study hero mockup).
- **Never** set `priority` on below-the-fold images (e.g., project cards further down the page); let them use native `loading="lazy"`.
- Prefix all `/public` paths with `withBasePath()` so `basePath` works on GitHub Pages.

### Deferred Video Loading & Viewport-Based Playback
- Never use bare `<video src="..." autoPlay>` for below-the-fold showcase videos—browsers will eagerly fetch multi-megabyte video files on initial load, competing with LCP.
- Use `IntersectionObserver` to:
  1. **Defer network loading**: set `preload="none"` and attach `src` only when the video approaches the viewport (e.g., `rootMargin: "200px 0px"`).
  2. **Viewport-based playback**: call `play()` when intersecting and `pause()` when scrolled out of view.
  3. **Reduced motion**: respect `prefers-reduced-motion: reduce` by skipping autoplay.

### Code Splitting & Minimal Client-Side JavaScript
- Keep pages (`page.tsx`), layouts, and static presentational sections (`Hero`, `About`, `LogoStrip`, `FeaturedCard`) as Server Components whenever possible.
- Restrict `"use client"` to genuinely interactive leaves (`SiteHeader` menu toggle, `WorkIndex` scroll-spy, `CaseStudy` scroll-spy, `ContactForm`, `Reveal`, `DeferredVideo`).
- Use `next/dynamic` for heavy below-the-fold interactive widgets when applicable; avoid adding third-party animation/UI libraries when CSS + `IntersectionObserver` suffices.

### GPU-Friendly Animations & Layout Shift Prevention (CLS)
- Animate **only** compositor-friendly properties: `transform` and `opacity`. Never animate `top`, `left`, `width`, `height`, or `margin`.
- Respect `@media (prefers-reduced-motion: reduce)` in all animations/transitions.
- Always reserve space for media before load using explicit `width`/`height` attributes or CSS `aspect-ratio` containers (`.mediaFrame`, `.heroMedia`).

### Font Optimization & Browser Caching
- Use `next/font/google` with `display: "swap"` and only the `subsets` and `weight` values actually referenced in `src/styles/typography.css`.
- For static exports (`output: "export"`), verify font files are self-hosted in `out/_next/static/media/`.
- Note static host caching constraints (e.g., GitHub Pages serves content-hashed `/_next/static/*` assets alongside default 10-minute `Cache-Control` on HTML/public files).

## 3. Verification & Documentation

1. Run `npx tsc --noEmit && npm run build` and confirm static export succeeds (`out/`).
2. Compare before/after metrics (bundle size, eager network payload on load, LCP/CLS/Lighthouse if available).
3. Document implemented optimizations, measured before/after results, and any unresolved media/hosting bottlenecks in `PROGRESS.md`.
