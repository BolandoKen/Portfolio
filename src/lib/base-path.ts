/** GitHub Pages project path. Omitted in development so local routes stay at `/`. */
export const basePath = process.env.NODE_ENV === "production" ? "/Portfolio" : "";

/** Prefix a public-folder path. `next/image` does not apply `basePath` on its own. */
export function withBasePath(path: string) {
  if (!path.startsWith("/") || path.startsWith("//")) {
    return path;
  }

  return `${basePath}${path}`;
}
