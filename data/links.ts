import type { SocialLink } from "./types";

/**
 * Centralized external-link registry.
 *
 * Confirmed public links are hardcoded here once. Optional profile/contact
 * links are driven by explicit public environment variables so nothing is
 * ever fabricated or duplicated across components.
 */
export const EXTERNAL_LINKS = {
  githubProfile: "https://github.com/KishanKikkeri",
  linkedinProfile: "https://www.linkedin.com/in/kishan-n-prasad/",
  contactEmail: "kishan.n.kikkeri@gmail.com",
  phone: "+919535616607",
  whatsappUrl: "https://wa.me/919535616607",
  resumePdfPublicPath: "/documents/kishan-resume.pdf",
  repositories: {
    vision:
      "https://github.com/KishanKikkeri/VISION_Virtual-Intelligent-Software-Innovation-Orchestration-Network",
    sherlock: "https://github.com/KishanKikkeri/SHERLOCK",
    thoughtgraph: "https://github.com/KishanKikkeri/ThoughtGraph",
    neuroflowAi: "https://github.com/KishanKikkeri/Neuroflow-AI",
    uhos: "https://github.com/KishanKikkeri/UHOS-Unified-Healthcare-Operating-System",
    athena:
      "https://github.com/KishanKikkeri/Athena-AI-Study-Intelligence-System",
    telegramYoutubeSummarizer:
      "https://github.com/KishanKikkeri/Telegram-Youtube-Summarizer",
    auctionSystem:
      "https://github.com/KishanKikkeri/Auction-and-Bidding-System",
    emscope:
      "https://github.com/KishanKikkeri/EMScope-Electromagnetic-Subsurface-Imaging-Simulator",
    polarTwin: "https://github.com/KishanKikkeri/Polar-Twin",
    crimegptCore: "https://github.com/KishanKikkeri/CrimeGPT-Core",
    weatherMcpAgent: "https://github.com/KishanKikkeri/Weather-MCP-Agent",
    zooGuideAgent: "https://github.com/KishanKikkeri/Zoo-Guide-Agent",
    orchestrateOrganizer:
      "https://github.com/interviewstreet/hackerrank-orchestrate-december26",
  },
  deployments: {
    thoughtgraph: "https://thought-graph-eight.vercel.app",
    uhos: "https://uhos-unified-healthcare-operating-s.vercel.app",
    polarTwin: "https://polar-twin-three.vercel.app",
  },
} as const;

export function getConfiguredSocialLinks(): SocialLink[] {
  const links: SocialLink[] = [
    {
      platform: "github",
      label: "GitHub — @KishanKikkeri",
      url: EXTERNAL_LINKS.githubProfile,
    },
  ];

  if (EXTERNAL_LINKS.linkedinProfile) {
    links.push({
      platform: "linkedin",
      label: "LinkedIn",
      url: EXTERNAL_LINKS.linkedinProfile,
    });
  }

  if (EXTERNAL_LINKS.contactEmail) {
    links.push({
      platform: "email",
      label: EXTERNAL_LINKS.contactEmail,
      url: `mailto:${EXTERNAL_LINKS.contactEmail}`,
    });
  }

  links.push(
    { platform: "phone", label: "+91-9535616607", url: `tel:${EXTERNAL_LINKS.phone}` },
    { platform: "whatsapp", label: "WhatsApp", url: EXTERNAL_LINKS.whatsappUrl },
  );

  return links;
}
