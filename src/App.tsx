import { useEffect, useMemo, useState } from 'react';
import { contentEn } from './data/content.en';
import { contentZh } from './data/content.zh';
import { useTheme } from './hooks/useTheme';
import { useLatestRelease } from './hooks/useLatestRelease';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TopologySection } from './components/TopologySection';
import { FeaturesSection } from './components/FeaturesSection';
import { ShowcaseSection } from './components/ShowcaseSection';
import { SecurityFaqSection } from './components/SecurityFaqSection';
import { InstallSection } from './components/InstallSection';
import { Footer } from './components/Footer';
import { LightboxDialog } from './components/LightboxDialog';
import type { Locale, ShowcaseImage } from './types/content';

const LOCALE_STORAGE_KEY = 'agenthub-site-locale';

function readPreferredLocale(): Locale {
  if (typeof window === 'undefined') return 'en';
  try {
    const queryLang = new URLSearchParams(window.location.search).get('lang');
    if (queryLang === 'zh' || queryLang === 'en') return queryLang;
    const stored = localStorage.getItem(LOCALE_STORAGE_KEY);
    if (stored === 'zh' || stored === 'en') return stored;
  } catch {
    // Fallback to default English
  }
  return 'en';
}

export function App() {
  const [locale, setLocale] = useState<Locale>('en');
  const { theme, toggleTheme } = useTheme();
  const release = useLatestRelease();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const preferred = readPreferredLocale();
    if (preferred !== 'en') {
      setLocale(preferred);
    }
  }, []);

  const content = locale === 'zh' ? contentZh : contentEn;

  const handleLocaleChange = (nextLocale: Locale) => {
    setLocale(nextLocale);
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
    } catch {
      // Ignore storage errors
    }
  };

  useEffect(() => {
    document.documentElement.lang = locale === 'zh' ? 'zh-CN' : 'en';
    document.title = content.meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', content.meta.description);
  }, [locale, content.meta.description, content.meta.title]);

  const allShowcaseImages = useMemo<ShowcaseImage[]>(() => {
    const imgs = content.showcase.images;
    return [
      imgs.webDesktop,
      imgs.webMobileLight,
      imgs.webMobileDark,
      imgs.androidSessions,
      imgs.androidLiveLight,
      imgs.androidChat,
      imgs.androidTools,
      imgs.runnerAgents,
      imgs.runnerUsage,
    ];
  }, [content.showcase.images]);

  const handleInspectImage = (image: ShowcaseImage) => {
    const idx = allShowcaseImages.findIndex((item) => item.id === image.id);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  return (
    <>
      <a href="#main-content" className="skip-link sr-only">
        {content.nav.skipToContent}
      </a>

      <Navbar
        content={content}
        locale={locale}
        onLocaleChange={handleLocaleChange}
        theme={theme}
        onToggleTheme={toggleTheme}
        version={release.version}
        releaseUrl={release.releaseUrl}
      />

      <main id="main-content">
        <HeroSection content={content} />
        <TopologySection content={content} />
        <FeaturesSection content={content} />
        <ShowcaseSection content={content} onInspectImage={handleInspectImage} />
        <SecurityFaqSection content={content} />
        <InstallSection content={content} release={release} />
      </main>

      <Footer content={content} />

      <LightboxDialog
        images={allShowcaseImages}
        activeIndex={lightboxIndex}
        onSelectIndex={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
        closeLabel={content.showcase.closeLightbox}
        prevLabel={content.showcase.prevImage}
        nextLabel={content.showcase.nextImage}
      />
    </>
  );
}

export default App;
