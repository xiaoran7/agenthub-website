import { useEffect, useState } from 'react';

export interface ReleaseInfo {
  version: string;
  publishedAt: string;
  releaseUrl: string;
  androidApkUrl: string;
  androidApkFile: string;
  windowsRunnerUrl: string;
  windowsRunnerFile: string;
  checksumsUrl: string;
  checksumsFile: string;
  isDirectHosted: boolean;
  isLive: boolean;
}

const REPO = 'xiaoran7/agenthub';
const RELEASES_BASE = `https://github.com/${REPO}/releases`;

const FALLBACK_RELEASE: ReleaseInfo = {
  version: 'v2.8.66',
  publishedAt: '2026-12-08',
  releaseUrl: `${RELEASES_BASE}/tag/v2.8.66`,
  androidApkUrl: './releases/AgentHub-v2.8.66-android-release.apk',
  androidApkFile: 'AgentHub-v2.8.66-android-release.apk',
  windowsRunnerUrl: './releases/agenthub-runner_2.8.66_windows-x64.zip',
  windowsRunnerFile: 'agenthub-runner_2.8.66_windows-x64.zip',
  checksumsUrl: './releases/AgentHub-v2.8.66-SHA256.txt',
  checksumsFile: 'AgentHub-v2.8.66-SHA256.txt',
  isDirectHosted: true,
  isLive: false,
};

interface DirectReleaseManifest {
  version?: string;
  publishedAt?: string;
  githubReleaseUrl?: string;
  assets?: {
    windowsRunner?: { file?: string; url?: string };
    androidApk?: { file?: string; url?: string };
    checksums?: { file?: string; url?: string };
  };
}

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

function parseSemver(tag: string): [number, number, number] | null {
  const m = /^v?(\d+)\.(\d+)\.(\d+)/.exec(tag.trim());
  if (!m) return null;
  return [Number(m[1]), Number(m[2]), Number(m[3])];
}

function compareSemver(a: string, b: string): number {
  const pa = parseSemver(a);
  const pb = parseSemver(b);
  if (!pa || !pb) return 0;
  for (let i = 0; i < 3; i += 1) {
    if (pa[i] !== pb[i]) return pa[i] - pb[i];
  }
  return 0;
}

function isSafeRelativeUrl(url: string | undefined): url is string {
  return typeof url === 'string' && (url.startsWith('./releases/') || url.startsWith('/releases/'));
}

export function useLatestRelease(): ReleaseInfo {
  const [release, setRelease] = useState<ReleaseInfo>(FALLBACK_RELEASE);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchLatest() {
      let current: ReleaseInfo = FALLBACK_RELEASE;

      // 1. Same-origin release manifest (fast direct downloads, zero third-party rate limits)
      try {
        const localRes = await fetch('./releases/latest.json', {
          headers: { Accept: 'application/json' },
          signal: controller.signal,
        });
        if (localRes.ok) {
          const manifest = (await localRes.json()) as DirectReleaseManifest;
          if (manifest.version && typeof manifest.version === 'string') {
            const win = manifest.assets?.windowsRunner;
            const apk = manifest.assets?.androidApk;
            const sums = manifest.assets?.checksums;
            current = {
              version: manifest.version,
              publishedAt:
                typeof manifest.publishedAt === 'string'
                  ? manifest.publishedAt
                  : current.publishedAt,
              releaseUrl:
                typeof manifest.githubReleaseUrl === 'string' &&
                manifest.githubReleaseUrl.startsWith('https://github.com/')
                  ? manifest.githubReleaseUrl
                  : `${RELEASES_BASE}/tag/${manifest.version}`,
              windowsRunnerUrl: isSafeRelativeUrl(win?.url) ? win.url : current.windowsRunnerUrl,
              windowsRunnerFile: win?.file || current.windowsRunnerFile,
              androidApkUrl: isSafeRelativeUrl(apk?.url) ? apk.url : current.androidApkUrl,
              androidApkFile: apk?.file || current.androidApkFile,
              checksumsUrl: isSafeRelativeUrl(sums?.url) ? sums.url : current.checksumsUrl,
              checksumsFile: sums?.file || current.checksumsFile,
              isDirectHosted: true,
              isLive: true,
            };
            setRelease(current);
          }
        }
      } catch {
        // Local dev or offline: keep SSR defaults
      }

      // 2. Check GitHub Releases — if a strictly newer tag exists there, upgrade links automatically
      try {
        const ghRes = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
          headers: { Accept: 'application/vnd.github+json' },
          signal: controller.signal,
        });
        if (!ghRes.ok) return;
        const data = (await ghRes.json()) as GitHubReleaseResponse;
        if (!data.tag_name) return;

        if (compareSemver(data.tag_name, current.version) > 0) {
          const assets = Array.isArray(data.assets) ? data.assets : [];
          const apkAsset = assets.find((a) => a.name.toLowerCase().endsWith('.apk'));
          const runnerAsset = assets.find(
            (a) =>
              a.name.toLowerCase().includes('runner') &&
              (a.name.toLowerCase().endsWith('.zip') || a.name.toLowerCase().endsWith('.exe'))
          );
          const shaAsset = assets.find((a) => a.name.toLowerCase().includes('sha256'));
          const releaseUrl = data.html_url || `${RELEASES_BASE}/tag/${data.tag_name}`;

          setRelease({
            version: data.tag_name,
            publishedAt: data.published_at ? data.published_at.slice(0, 10) : current.publishedAt,
            releaseUrl,
            androidApkUrl: apkAsset?.browser_download_url || releaseUrl,
            androidApkFile: apkAsset?.name || current.androidApkFile,
            windowsRunnerUrl: runnerAsset?.browser_download_url || releaseUrl,
            windowsRunnerFile: runnerAsset?.name || current.windowsRunnerFile,
            checksumsUrl: shaAsset?.browser_download_url || releaseUrl,
            checksumsFile: shaAsset?.name || current.checksumsFile,
            isDirectHosted: false,
            isLive: true,
          });
        }
      } catch {
        // Offline or GitHub API rate-limited: direct same-origin links stay active
      }
    }

    void fetchLatest();
    return () => controller.abort();
  }, []);

  return release;
}
