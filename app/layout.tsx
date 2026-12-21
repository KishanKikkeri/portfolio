import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ExperienceProvider } from "@/lib/experience-state";
import { SmoothScrollProvider } from "@/lib/motion/lenis-context";
import { ExperienceBootstrap } from "@/components/animation/ExperienceBootstrap";
import { CustomCursor } from "@/components/animation/CustomCursor";
import { NavBar } from "@/components/navigation/NavBar";
import { Footer } from "@/components/navigation/Footer";
import { SkipLink } from "@/components/ui/SkipLink";
import { siteMetadata } from "@/data/site";
import "lenis/dist/lenis.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteMetadata.siteUrl),
  title: {
    default: `${siteMetadata.name} — ${siteMetadata.role}`,
    template: `%s — ${siteMetadata.name}`,
  },
  description: siteMetadata.description,
  openGraph: {
    title: `${siteMetadata.name} — ${siteMetadata.role}`,
    description: siteMetadata.description,
    siteName: siteMetadata.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteMetadata.name} — ${siteMetadata.role}`,
    description: siteMetadata.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ExperienceProvider>
          <SmoothScrollProvider>
            <ExperienceBootstrap>
              <CustomCursor />
              <SkipLink />
              <NavBar />
              <main id="main-content">{children}</main>
              <Footer />
            </ExperienceBootstrap>
          </SmoothScrollProvider>
        </ExperienceProvider>
      </body>
    </html>
  );
}
