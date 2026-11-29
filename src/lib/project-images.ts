import images from "@content/generated/project-images.json";

/**
 * Project screenshots from the generated manifest (`pnpm gorsel:manifest`, runs before every
 * build). Cover = cover, else the first desktop shot, else the first phone shot, else none
 * (BR-IMG-005: the card falls back to the name plate, never a broken image).
 */
export type ProjectImage = { src: string; width: number; height: number; blurDataURL: string };
type Entry = { cover: ProjectImage | null; desktop: ProjectImage[]; mobile: ProjectImage[] };

const manifest = images as Record<string, Entry | undefined>;

export function projectImages(slug: string): Entry {
  return manifest[slug] ?? { cover: null, desktop: [], mobile: [] };
}

export function projectCover(slug: string): ProjectImage | null {
  const entry = projectImages(slug);
  return entry.cover ?? entry.desktop[0] ?? entry.mobile[0] ?? null;
}
