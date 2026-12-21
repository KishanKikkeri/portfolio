import type { NextConfig } from "next";

/**
 * Phase 1 (Foundation): intentionally minimal.
 * Image domains, bundle analysis, and 3D/asset-specific webpack config
 * belong to later phases (3D World, Performance) once those assets exist.
 */
const nextConfig: NextConfig = {
  reactStrictMode: true,
};

export default nextConfig;
