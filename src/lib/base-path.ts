/** GitHub Pages project path. Omitted locally and on Vercel so routes stay at `/`. */
export const basePath =
  process.env.GITHUB_ACTIONS === "true" && !process.env.VERCEL ? "/Portfolio" : "";

/** Prefix a public-folder path. `next/image` does not apply `basePath` on its own. */
export function withBasePath(path: string) {
  if (!path.startsWith("/") || path.startsWith("//")) {
    return path;
  }

  return `${basePath}${path}`;
}
