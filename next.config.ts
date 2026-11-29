import type { NextConfig } from "next";
import { basePath } from "./src/lib/base-path";

const nextConfig: NextConfig = {
  output: "export",
  // GitHub Pages serves a directory instead of `route.html` when both exist.
  // Case study routes also emit a payload directory, so pages must be `index.html`.
  trailingSlash: true,
  ...(basePath ? { basePath } : {}),
  images: {
    unoptimized: true,
  },
  // Partial prerendering from Cache Components is incompatible with a static
  // export. Partial Prefetching requires Cache Components, so it stays off too.
  cacheComponents: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
