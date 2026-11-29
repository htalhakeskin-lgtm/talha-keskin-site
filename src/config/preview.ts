/** Live preview parameters (PLAN.md §9: P-02 timeout, P-03 desktop render width). */
export const PREVIEW = {
  timeoutMs: 10_000, // P-02
  desktop: { width: 1280, height: 800 }, // P-03: rendered at 1280 px, scaled to the desk
  mobile: { width: 390, height: 844 },
  /** Below this viewport width the preview opens full-screen in a dialog (phone view only). */
  dialogBelow: 768,
} as const;
