import type { MetadataRoute } from "next";
import { siteMetadata } from "@/data/site";
import { projects } from "@/data/projects";

const staticRoutes = [
  "",
  "/projects",
  "/experience",
  "/achievements",
  "/certifications",
  "/skills",
  "/education",
  "/about",
  "/contact",
  "/profile",
  "/resume",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteMetadata.siteUrl}${route}`,
    lastModified: new Date(),
  }));

  const projectEntries: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${siteMetadata.siteUrl}/projects/${project.slug}`,
    lastModified: new Date(),
  }));

  return [...staticEntries, ...projectEntries];
}
