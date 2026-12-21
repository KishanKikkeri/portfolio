import { siteMetadata } from "@/data/site";
import { EXTERNAL_LINKS } from "@/data/links";
import type { Project } from "@/data/types";

export function buildPersonJsonLd() {
  const sameAs: string[] = [EXTERNAL_LINKS.githubProfile];
  if (EXTERNAL_LINKS.linkedinProfile) {
    sameAs.push(EXTERNAL_LINKS.linkedinProfile);
  }

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteMetadata.name,
    description: siteMetadata.description,
    url: siteMetadata.siteUrl,
    sameAs,
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: siteMetadata.institution,
    },
    knowsAbout: [
      "Artificial Intelligence",
      "Multi-Agent Systems",
      "Software Engineering",
      "Backend Engineering",
      "Retrieval-Augmented Generation",
      "System Architecture",
    ],
  };
}

export function buildWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${siteMetadata.name} — Portfolio`,
    description: siteMetadata.description,
    url: siteMetadata.siteUrl,
  };
}

export function buildProfilePageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: `${siteMetadata.name} — Engineering Profile`,
    url: `${siteMetadata.siteUrl}/profile`,
    mainEntity: buildPersonJsonLd(),
  };
}

export function buildProjectJsonLd(project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.fullName ? `${project.name} — ${project.fullName}` : project.name,
    description: project.summary,
    url: `${siteMetadata.siteUrl}/projects/${project.slug}`,
    author: {
      "@type": "Person",
      name: siteMetadata.name,
      url: siteMetadata.siteUrl,
    },
    ...(project.links.github ? { codeRepository: project.links.github } : {}),
    keywords: project.techStack.join(", "),
  };
}

export function buildBreadcrumbJsonLd(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${siteMetadata.siteUrl}${item.path}`,
    })),
  };
}
