import {
  GITHUB_REPO_SNAPSHOTS,
  GITHUB_SNAPSHOT_DATE,
  type RepoSnapshot,
} from "@/data/github-snapshot";

const GITHUB_USER = "KishanKikkeri";
const FETCH_TIMEOUT_MS = 3500;

export interface RepoMetadataResult {
  snapshot: RepoSnapshot;
  verifiedDate: string;
}

/**
 * Server-side GitHub repository metadata lookup with explicit timeout,
 * optional GITHUB_TOKEN support, ISR caching, and graceful fallback to
 * the verified static snapshot. Never runs in the browser and never
 * blocks essential portfolio content if GitHub is unreachable or rate-limited.
 */
export async function getProjectRepoMetadata(
  slug: string,
): Promise<RepoMetadataResult | null> {
  const base = GITHUB_REPO_SNAPSHOTS[slug];
  if (!base) return null;

  // During local static builds without a token, avoid burning API rate limits
  // or causing build-time flakiness — use the verified snapshot directly unless
  // opt-in live refresh is explicitly configured with GITHUB_TOKEN.
  const token = process.env.GITHUB_TOKEN?.trim();
  if (!token) {
    return { snapshot: base, verifiedDate: GITHUB_SNAPSHOT_DATE };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const res = await fetch(
      `https://api.github.com/repos/${GITHUB_USER}/${encodeURIComponent(base.repoName)}`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "KishanKikkeri-Portfolio",
          Authorization: `Bearer ${token}`,
        },
        signal: controller.signal,
        next: { revalidate: 3600 },
      },
    );

    if (!res.ok) {
      return { snapshot: base, verifiedDate: GITHUB_SNAPSHOT_DATE };
    }

    const data = (await res.json()) as {
      language?: string | null;
      updated_at?: string;
      homepage?: string | null;
      description?: string | null;
    };

    return {
      snapshot: {
        ...base,
        language: data.language ?? base.language,
        updatedAt: data.updated_at ? data.updated_at.slice(0, 10) : base.updatedAt,
        homepage: data.homepage ?? base.homepage,
        description: data.description ?? base.description,
        source: "live",
      },
      verifiedDate: new Date().toISOString().slice(0, 10),
    };
  } catch {
    return { snapshot: base, verifiedDate: GITHUB_SNAPSHOT_DATE };
  } finally {
    clearTimeout(timeout);
  }
}
