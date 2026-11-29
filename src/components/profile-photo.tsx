import Image from "next/image";

import about from "@/assets/profile/about.jpg";
import hero from "@/assets/profile/hero.jpg";

/**
 * The owner's photo in its two roles (PLAN.md §5.4, REQ-004). Two different files (GK-03,
 * BR-IMG-001): hero is a 4:5 portrait, about a wider 3:2 framing. Static imports give width,
 * height and a blur placeholder; next/image serves AVIF / WebP with a generated srcset.
 * Hero is the LCP element: eager + fetchPriority high (Next 16 replaces `priority`, BR-IMG-002).
 * Replace the photos by overwriting src/assets/profile/{hero,about}.jpg (README).
 */
const ROLES = {
  hero: {
    src: hero,
    sizes: "(min-width: 1024px) 40vw, 100vw",
    eager: true,
  },
  about: {
    src: about,
    sizes: "(min-width: 1024px) 33vw, 100vw",
    eager: false,
  },
} as const;

type Props = { variant: keyof typeof ROLES; alt: string; className?: string };

export function ProfilePhoto({ variant, alt, className }: Props) {
  const photo = ROLES[variant];
  return (
    <Image
      src={photo.src}
      alt={alt}
      sizes={photo.sizes}
      placeholder="blur"
      quality={75}
      loading={photo.eager ? "eager" : "lazy"}
      fetchPriority={photo.eager ? "high" : "auto"}
      className={className}
    />
  );
}
