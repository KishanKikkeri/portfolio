import type { SocialLink } from "./types";

/**
 * Only confirmed, verified external destinations live here.
 * LinkedIn, email, Instagram, and résumé PDF remain unpopulated until
 * confirmed (Phase 7 / docs/ASSET_REQUIREMENTS.md).
 */
export const socials: SocialLink[] = [
  {
    platform: "github",
    label: "GitHub — @KishanKikkeri",
    url: "https://github.com/KishanKikkeri",
  },
];
