import { me } from "@content";

import { publicEnv } from "@/lib/public-env";

/**
 * Shell identity (header, footer, share image). Single source: content/profile.ts.
 * There is deliberately no phone field anywhere (BR-ICR-001, PLAN.md K-05).
 */
export const site = {
  url: publicEnv.NEXT_PUBLIC_SITE_URL,
  name: me.name,
  shortName: "Talha Keskin",
  /** Web manifest name only; page titles come from messages/{tr,en}.json (Meta.title). */
  title: me.title.tr,
  location: "Sakarya",
  email: me.email,
  github: me.github,
  linkedin: me.linkedin,
} as const;
