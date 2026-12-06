import { useEffect, useState } from 'react';

export interface ReleaseInfo {
  version: string;
  publishedAt: string;
  releaseUrl: string;
  androidApkUrl: string;
  windowsRunnerUrl: string;
  isLive: boolean;
}

const REPO = 'xiaoran7/agenthub';
const RELEASES_BASE = `https://github.com/${REPO}/releases`;

const FALLBACK_RELEASE: ReleaseInfo = {
  version: 'v2.8.39',
  publishedAt: '2026-12-05',
  releaseUrl: `${RELEASES_BASE}/latest`,
  androidApkUrl: `${RELEASES_BASE}/latest`,
  windowsRunnerUrl: `${RELEASES_BASE}/latest`,
  isLive: false,
};

interface GitHubAsset {
  name: string;
  browser_download_url: string;
}

interface GitHubReleaseResponse {
  tag_name?: string;
  published_at?: string;
  html_url?: string;
  assets?: GitHubAsset[];
}

export function useLatestRelease(): ReleaseInfo {
  const [release, setRelease] = useState<ReleaseInfo>(FALLBACK_RELEASE);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchLatest() {
      try {
        const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
          headers: { Accept: 'application/vnd.github+json' },
          signal: controller.signal,
        });
        if (!res.ok) return;
        const data = (await res.json()) as GitHubReleaseResponse;
        if (!data.tag_name) return;

        const assets = Array.isArray(data.assets) ? data.assets : [];
        const apkAsset = assets.find((a) => a.name.toLowerCase().endsWith('.apk'));
        const runnerAsset = assets.find(
          (a) =>
            a.name.toLowerCase().includes('runner') &&
            (a.name.toLowerCase().endsWith('.zip') || a.name.toLowerCase().endsWith('.exe'))
        );

        const publishedDate = data.published_at ? data.published_at.slice(0, 10) : FALLBACK_RELEASE.publishedAt;
        const releaseUrl = data.html_url || `${RELEASES_BASE}/tag/${data.tag_name}`;

        setRelease({
          version: data.tag_name,
          publishedAt: publishedDate,
          releaseUrl,
          androidApkUrl: apkAsset?.browser_download_url || releaseUrl,
          windowsRunnerUrl: runnerAsset?.browser_download_url || releaseUrl,
          isLive: true,
        });
      } catch {
        // Offline or rate-limited: fallback release stays active
      }
    }

    fetchLatest();
    return () => controller.abort();
  }, []);

  return release;
}
