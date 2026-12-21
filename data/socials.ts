import type { SocialLink } from "./types";
import { getConfiguredSocialLinks } from "./links";

/**
 * Re-exported from the single centralized external-link registry (data/links.ts)
 * so every component reads confirmed and env-configured links identically.
 */
export const socials: SocialLink[] = getConfiguredSocialLinks();
