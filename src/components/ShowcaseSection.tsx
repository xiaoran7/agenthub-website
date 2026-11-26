import { useState } from 'react';
import { Expand, Globe, Smartphone, TerminalSquare } from 'lucide-react';
import type { ShowcaseImage, SiteContent } from '../types/content';

interface ShowcaseSectionProps {
  content: SiteContent;
  onInspectImage: (image: ShowcaseImage) => void;
}

type SurfaceTab = 'web' | 'android' | 'runner';

export function ShowcaseSection({ content, onInspectImage }: ShowcaseSectionProps) {
  const [activeTab, setActiveTab] = useState<SurfaceTab>('web');
  const [mobilePreviewTheme, setMobilePreviewTheme] = useState<'mint' | 'forest'>('mint');

  const { showcase } = content;
  const imgs = showcase.images;
  const mobileCompareImage = mobilePreviewTheme === 'mint' ? imgs.webMobileLight : imgs.webMobileDark;

  const tabMeta: Array<{ id: SurfaceTab; label: string; icon: typeof Globe }> = [
    { id: 'web', label: showcase.tabs.web.label, icon: Globe },
    { id: 'android', label: showcase.tabs.android.label, icon: Smartphone },
    { id: 'runner', label: showcase.tabs.runner.label, icon: TerminalSquare },
  ];

  const androidScreens = [
    imgs.androidSessions,
    imgs.androidChat,
    imgs.androidTools,
    imgs.androidNewSession,
  ];

  return (
    <section id="showcase" className="section">
      <div className="container">
        <div className="section-header reveal-on-scroll">
          <div className="section-eyebrow">
            <span className="section-index">{showcase.index}</span>
            <span>{showcase.eyebrow}</span>
          </div>
          <h2 className="section-title">{showcase.title}</h2>
          <p className="section-lead">{showcase.lead}</p>
        </div>

        <div className="showcase-bar">
          <div className="segmented-tabs" role="tablist" aria-label={showcase.eyebrow}>
            {tabMeta.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                role="tab"
                id={`tab-surface-${id}`}
                aria-selected={activeTab === id}
                aria-controls={`panel-surface-${id}`}
                className="seg-tab"
                onClick={() => setActiveTab(id)}
              >
                <Icon size={16} strokeWidth={2} />
                <span>{label}</span>
              </button>
            ))}
          </div>
          <p className="showcase-summary">{showcase.tabs[activeTab].summary}</p>
        </div>

        <div
          className="showcase-panel-frame"
          role="tabpanel"
          id={`panel-surface-${activeTab}`}
          aria-labelledby={`tab-surface-${activeTab}`}
        >
          {activeTab === 'web' && (
            <div className="showcase-web-grid">
              <figure className="capture-card capture-card-desktop">
                <button
                  type="button"
                  className="capture-trigger capture-trigger-desktop"
                  onClick={() => onInspectImage(imgs.webDesktop)}
                  aria-label={`${showcase.inspectHint}: ${imgs.webDesktop.caption}`}
                >
                  <img
                    src={imgs.webDesktop.src}
                    alt={imgs.webDesktop.alt}
                    width={imgs.webDesktop.width}
                    height={imgs.webDesktop.height}
                    loading="lazy"
                  />
                  <span className="capture-zoom-pill">
                    <Expand size={13} />
                    <span>{showcase.inspectHint}</span>
                  </span>
                </button>
                <figcaption className="capture-meta">
                  <span className="capture-tag">{imgs.webDesktop.tag}</span>
                  <span className="capture-caption">{imgs.webDesktop.caption}</span>
                </figcaption>
              </figure>

              <div className="showcase-web-side">
                <figure className="capture-card">
                  <div className="theme-compare-head">
                    <span className="capture-tag">{showcase.themeCompareLabel}</span>
                    <div className="mini-toggle" role="group" aria-label={showcase.themeCompareLabel}>
                      <button
                        type="button"
                        aria-pressed={mobilePreviewTheme === 'mint'}
                        onClick={() => setMobilePreviewTheme('mint')}
                      >
                        {showcase.themeMint}
                      </button>
                      <button
                        type="button"
                        aria-pressed={mobilePreviewTheme === 'forest'}
                        onClick={() => setMobilePreviewTheme('forest')}
                      >
                        {showcase.themeForest}
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="capture-trigger capture-trigger-compare"
                    onClick={() => onInspectImage(mobileCompareImage)}
                    aria-label={`${showcase.inspectHint}: ${mobileCompareImage.caption}`}
                  >
                    <img
                      src={mobileCompareImage.src}
                      alt={mobileCompareImage.alt}
                      width={mobileCompareImage.width}
                      height={mobileCompareImage.height}
                      loading="lazy"
                    />
                    <span className="capture-zoom-pill">
                      <Expand size={13} />
                      <span>{showcase.inspectHint}</span>
                    </span>
                  </button>
                  <figcaption className="capture-meta">
                    <span className="capture-caption">{mobileCompareImage.caption}</span>
                  </figcaption>
                </figure>

                <figure className="capture-card">
                  <button
                    type="button"
                    className="capture-trigger capture-trigger-diff"
                    onClick={() => onInspectImage(imgs.webDiffCard)}
                    aria-label={`${showcase.inspectHint}: ${imgs.webDiffCard.caption}`}
                  >
                    <img
                      src={imgs.webDiffCard.src}
                      alt={imgs.webDiffCard.alt}
                      width={imgs.webDiffCard.width}
                      height={imgs.webDiffCard.height}
                      loading="lazy"
                    />
                    <span className="capture-zoom-pill">
                      <Expand size={13} />
                      <span>{showcase.inspectHint}</span>
                    </span>
                  </button>
                  <figcaption className="capture-meta">
                    <span className="capture-tag">{imgs.webDiffCard.tag}</span>
                    <span className="capture-caption">{imgs.webDiffCard.caption}</span>
                  </figcaption>
                </figure>
              </div>
            </div>
          )}

          {activeTab === 'android' && (
            <div className="showcase-android-grid">
              {androidScreens.map((screen) => (
                <figure key={screen.id} className="capture-card">
                  <button
                    type="button"
                    className="capture-trigger capture-trigger-phone"
                    onClick={() => onInspectImage(screen)}
                    aria-label={`${showcase.inspectHint}: ${screen.caption}`}
                  >
                    <img
                      src={screen.src}
                      alt={screen.alt}
                      width={screen.width}
                      height={screen.height}
                      loading="lazy"
                    />
                    <span className="capture-zoom-pill">
                      <Expand size={13} />
                      <span>{showcase.inspectHint}</span>
                    </span>
                  </button>
                  <figcaption className="capture-meta">
                    <span className="capture-tag">{screen.tag}</span>
                    <span className="capture-caption">{screen.caption}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}

          {activeTab === 'runner' && (
            <div className="showcase-runner-grid">
              {[imgs.runnerAgents, imgs.runnerUsage].map((screen) => (
                <figure key={screen.id} className="capture-card">
                  <button
                    type="button"
                    className="capture-trigger capture-trigger-runner"
                    onClick={() => onInspectImage(screen)}
                    aria-label={`${showcase.inspectHint}: ${screen.caption}`}
                  >
                    <img
                      src={screen.src}
                      alt={screen.alt}
                      width={screen.width}
                      height={screen.height}
                      loading="lazy"
                    />
                    <span className="capture-zoom-pill">
                      <Expand size={13} />
                      <span>{showcase.inspectHint}</span>
                    </span>
                  </button>
                  <figcaption className="capture-meta">
                    <span className="capture-tag">{screen.tag}</span>
                    <span className="capture-caption">{screen.caption}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
