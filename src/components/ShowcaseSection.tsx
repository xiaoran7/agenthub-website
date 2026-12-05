import { useRef, useState, type KeyboardEvent } from 'react';
import { Expand, Globe, Smartphone, TerminalSquare } from 'lucide-react';
import type { ShowcaseImage, SiteContent } from '../types/content';

interface ShowcaseSectionProps {
  content: SiteContent;
  onInspectImage: (image: ShowcaseImage) => void;
}

type SurfaceTab = 'web' | 'android' | 'runner';

const TAB_ORDER: SurfaceTab[] = ['web', 'android', 'runner'];

export function ShowcaseSection({ content, onInspectImage }: ShowcaseSectionProps) {
  const [activeTab, setActiveTab] = useState<SurfaceTab>('web');
  const [mobilePreviewTheme, setMobilePreviewTheme] = useState<'mint' | 'forest'>('mint');
  const tabRefs = useRef<Record<SurfaceTab, HTMLButtonElement | null>>({
    web: null,
    android: null,
    runner: null,
  });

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
    imgs.androidLiveLight,
    imgs.androidChat,
    imgs.androidTools,
  ];

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, currentIdx: number) => {
    let nextIdx: number | null = null;
    if (event.key === 'ArrowRight') nextIdx = (currentIdx + 1) % TAB_ORDER.length;
    else if (event.key === 'ArrowLeft') nextIdx = (currentIdx - 1 + TAB_ORDER.length) % TAB_ORDER.length;
    else if (event.key === 'Home') nextIdx = 0;
    else if (event.key === 'End') nextIdx = TAB_ORDER.length - 1;
    if (nextIdx === null) return;

    event.preventDefault();
    const nextTab = TAB_ORDER[nextIdx];
    setActiveTab(nextTab);
    tabRefs.current[nextTab]?.focus();
  };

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
            {tabMeta.map(({ id, label, icon: Icon }, idx) => (
              <button
                key={id}
                ref={(el) => {
                  tabRefs.current[id] = el;
                }}
                type="button"
                role="tab"
                id={`tab-surface-${id}`}
                tabIndex={activeTab === id ? 0 : -1}
                aria-selected={activeTab === id}
                aria-controls={`panel-surface-${id}`}
                className="seg-tab"
                onClick={() => setActiveTab(id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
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
            <div key="web" className="showcase-web-grid tab-panel-animate">
              <figure className="capture-card">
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
                </button>
                <figcaption className="capture-footer">
                  <div className="capture-meta">
                    <span className="capture-tag">{imgs.webDesktop.tag}</span>
                    <span className="capture-caption">{imgs.webDesktop.caption}</span>
                  </div>
                  <button
                    type="button"
                    className="capture-inspect-btn"
                    onClick={() => onInspectImage(imgs.webDesktop)}
                    aria-label={`${showcase.inspectHint}: ${imgs.webDesktop.tag}`}
                  >
                    <Expand size={14} />
                    <span>{showcase.inspectHint}</span>
                  </button>
                </figcaption>
              </figure>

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
                  className="capture-trigger capture-trigger-mobile-full"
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
                </button>
                <figcaption className="capture-footer">
                  <div className="capture-meta">
                    <span className="capture-tag">{mobileCompareImage.tag}</span>
                    <span className="capture-caption">{mobileCompareImage.caption}</span>
                  </div>
                  <button
                    type="button"
                    className="capture-inspect-btn capture-inspect-icon-only"
                    onClick={() => onInspectImage(mobileCompareImage)}
                    aria-label={`${showcase.inspectHint}: ${mobileCompareImage.tag}`}
                    title={showcase.inspectHint}
                  >
                    <Expand size={14} />
                  </button>
                </figcaption>
              </figure>
            </div>
          )}

          {activeTab === 'android' && (
            <div key="android" className="showcase-android-grid tab-panel-animate">
              {androidScreens.map((screen) => (
                <figure key={screen.id} className="capture-card">
                  <button
                    type="button"
                    className={
                      screen.kind === 'mobile-light'
                        ? 'capture-trigger capture-trigger-phone capture-trigger-phone-light'
                        : 'capture-trigger capture-trigger-phone'
                    }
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
                  </button>
                  <figcaption className="capture-footer">
                    <div className="capture-meta">
                      <span className="capture-tag">{screen.tag}</span>
                      <span className="capture-caption">{screen.caption}</span>
                    </div>
                    <button
                      type="button"
                      className="capture-inspect-btn capture-inspect-icon-only"
                      onClick={() => onInspectImage(screen)}
                      aria-label={`${showcase.inspectHint}: ${screen.tag}`}
                      title={showcase.inspectHint}
                    >
                      <Expand size={14} />
                    </button>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}

          {activeTab === 'runner' && (
            <div key="runner" className="showcase-runner-grid tab-panel-animate">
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
                  </button>
                  <figcaption className="capture-footer">
                    <div className="capture-meta">
                      <span className="capture-tag">{screen.tag}</span>
                      <span className="capture-caption">{screen.caption}</span>
                    </div>
                    <button
                      type="button"
                      className="capture-inspect-btn"
                      onClick={() => onInspectImage(screen)}
                      aria-label={`${showcase.inspectHint}: ${screen.tag}`}
                    >
                      <Expand size={14} />
                      <span>{showcase.inspectHint}</span>
                    </button>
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
