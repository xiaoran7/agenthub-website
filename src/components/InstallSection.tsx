import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileCheck2,
  MonitorDown,
  Smartphone,
  Terminal,
} from 'lucide-react';
import { InlineHelpTip } from './InlineHelpTip';
import type { ReleaseInfo } from '../hooks/useLatestRelease';
import type { SiteContent } from '../types/content';

interface InstallSectionProps {
  content: SiteContent;
  release: ReleaseInfo;
}

type InstallTab = 'docker' | 'local' | 'source';

const INSTALL_TAB_ORDER: InstallTab[] = ['docker', 'local', 'source'];

async function copyTextWithFallback(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to legacy textarea copy
  }

  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

export function InstallSection({ content, release }: InstallSectionProps) {
  const [activeTab, setActiveTab] = useState<InstallTab>('docker');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const tabRefs = useRef<Record<InstallTab, HTMLButtonElement | null>>({
    docker: null,
    local: null,
    source: null,
  });

  const { install } = content;
  const activeConfig = install.tabs[activeTab];

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async (id: string, text: string) => {
    const ok = await copyTextWithFallback(text);
    if (!ok) return;
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    setCopiedId(id);
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedId(null);
      copyTimerRef.current = null;
    }, 1800);
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, currentIdx: number) => {
    let nextIdx: number | null = null;
    if (event.key === 'ArrowRight') nextIdx = (currentIdx + 1) % INSTALL_TAB_ORDER.length;
    else if (event.key === 'ArrowLeft')
      nextIdx = (currentIdx - 1 + INSTALL_TAB_ORDER.length) % INSTALL_TAB_ORDER.length;
    else if (event.key === 'Home') nextIdx = 0;
    else if (event.key === 'End') nextIdx = INSTALL_TAB_ORDER.length - 1;
    if (nextIdx === null) return;

    event.preventDefault();
    const nextTab = INSTALL_TAB_ORDER[nextIdx];
    setActiveTab(nextTab);
    tabRefs.current[nextTab]?.focus();
  };

  return (
    <section id="install" className="section">
      <div className="container">
        <div className="section-header reveal-on-scroll">
          <div className="section-eyebrow">
            <span className="section-index">{install.index}</span>
            <span>{install.eyebrow}</span>
          </div>
          <h2 className="section-title">{install.title}</h2>
          <p className="section-lead">{install.lead}</p>
        </div>

        <div className="install-grid reveal-on-scroll">
          <aside className="release-panel">
            <div className="release-meta-line">
              <span className="version-pill">{release.version}</span>
              <span>{release.publishedAt}</span>
              <span>·</span>
              <a href={release.releaseUrl} target="_blank" rel="noopener noreferrer">
                {install.releaseNotesLink}
              </a>
            </div>

            <div className="download-stack">
              <a
                href={release.windowsRunnerUrl}
                download={release.isDirectHosted ? release.windowsRunnerFile : undefined}
                target={release.isDirectHosted ? undefined : '_blank'}
                rel={release.isDirectHosted ? undefined : 'noopener noreferrer'}
                className="btn btn-primary"
              >
                <span className="btn-label-group">
                  <MonitorDown size={18} strokeWidth={2.1} aria-hidden="true" />
                  <span>{install.downloadRunner}</span>
                </span>
                <Download size={16} aria-hidden="true" />
              </a>

              <a
                href={release.androidApkUrl}
                download={release.isDirectHosted ? release.androidApkFile : undefined}
                target={release.isDirectHosted ? undefined : '_blank'}
                rel={release.isDirectHosted ? undefined : 'noopener noreferrer'}
                className="btn btn-secondary"
              >
                <span className="btn-label-group">
                  <Smartphone size={18} strokeWidth={2} aria-hidden="true" />
                  <span>{install.downloadAndroid}</span>
                </span>
                <Download size={16} aria-hidden="true" />
              </a>
            </div>

            <div className="download-aux-links">
              <a
                href={release.checksumsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="release-aux-link"
              >
                <FileCheck2 size={14} strokeWidth={1.9} aria-hidden="true" />
                <span>{install.checksumsLink}</span>
              </a>
              <a
                href={release.releaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="release-aux-link"
              >
                <span>{install.githubMirrorLink}</span>
                <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>

            <p className="checksum-note">{install.checksumNote}</p>

            <div className="release-specs">
              <div className="release-specs-title">{install.specsTitle}</div>
              <dl className="release-specs-list">
                {install.specs.map((row) => (
                  <div key={row.label} className="release-spec-row">
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <a
              href="https://github.com/xiaoran7/agenthub/releases"
              target="_blank"
              rel="noopener noreferrer"
              className="all-releases-link"
            >
              <span>{install.allAssetsLink}</span>
              <ArrowUpRight size={15} />
            </a>
          </aside>

          <div className="install-steps-panel">
            <div className="segmented-tabs" role="tablist" aria-label={install.eyebrow}>
              {INSTALL_TAB_ORDER.map((tabId, idx) => (
                <button
                  key={tabId}
                  ref={(el) => {
                    tabRefs.current[tabId] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-install-${tabId}`}
                  tabIndex={activeTab === tabId ? 0 : -1}
                  aria-selected={activeTab === tabId}
                  aria-controls={`panel-install-${tabId}`}
                  className="seg-tab"
                  onClick={() => setActiveTab(tabId)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                >
                  <Terminal size={15} strokeWidth={2} />
                  <span>{install.tabs[tabId].label}</span>
                </button>
              ))}
            </div>

            <div
              key={activeTab}
              role="tabpanel"
              id={`panel-install-${activeTab}`}
              aria-labelledby={`tab-install-${activeTab}`}
              className="tab-panel-animate install-panel-body"
            >
              <p className="install-tab-desc">
                <strong className="install-tab-badge">{activeConfig.badge}</strong>
                {activeConfig.description}
              </p>

              <ol className="step-list">
                {activeConfig.steps.map((item) => {
                  const copyKey = `${activeTab}-${item.step}`;
                  const isCopied = copiedId === copyKey;
                  return (
                    <li key={copyKey} className="step-card">
                      <div className="step-head">
                        <span className="step-num">{item.step}</span>
                        <h3>{item.title}</h3>
                        {item.helpTip && <InlineHelpTip tip={item.helpTip} />}
                      </div>
                      <p className="step-note">{item.note}</p>
                      {item.command && (
                        <div className="code-box">
                          <div className="code-box-head">
                            <span className="code-box-lang">shell</span>
                            <button
                              type="button"
                              className="copy-btn"
                              onClick={() => void handleCopy(copyKey, item.command!)}
                            >
                              {isCopied ? <Check size={13} /> : <Copy size={13} />}
                              <span>{isCopied ? install.copiedLabel : install.copyLabel}</span>
                            </button>
                          </div>
                          <div className="code-box-scroll">
                            <pre role="region" aria-label={item.title} tabIndex={0}>
                              <code>{item.command}</code>
                            </pre>
                          </div>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
