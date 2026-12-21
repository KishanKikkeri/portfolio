import fs from "node:fs";
import path from "node:path";

const PUBLIC_ROOT = path.join(process.cwd(), "public");

/**
 * Checks at build/server time whether an optional asset actually exists
 * under /public before rendering download buttons or media tags.
 */
export function publicAssetExists(publicPath: string): boolean {
  if (!publicPath.startsWith("/") || publicPath.includes("..")) {
    return false;
  }
  try {
    const fullPath = path.join(PUBLIC_ROOT, publicPath);
    return fs.existsSync(fullPath) && fs.statSync(fullPath).isFile();
  } catch {
    return false;
  }
}

export function isResumePdfAvailable(): boolean {
  return publicAssetExists("/documents/kishan-resume.pdf");
}
