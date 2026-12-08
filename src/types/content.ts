export type Locale = 'en' | 'zh';
export type ThemeMode = 'light' | 'dark';

export interface HelpTipPoint {
  lead: string;
  detail: string;
  code?: string;
}

export interface HelpTipContent {
  ariaLabel: string;
  title: string;
  points: HelpTipPoint[];
}

export interface ShowcaseImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
  tag: string;
  width: number;
  height: number;
  kind: 'desktop' | 'mobile' | 'mobile-light' | 'runner' | 'card';
}

export interface RecentMilestone {
  version: string;
  date: string;
  title: string;
  summary: string;
  tags: string[];
}

export interface SiteContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    skipToContent: string;
    primaryLabel: string;
    mobileLabel: string;
    footerLabel: string;
    howItWorks: string;
    features: string;
    showcase: string;
    security: string;
    compare: string;
    faq: string;
    github: string;
    getStarted: string;
    toggleMenu: string;
    switchToDark: string;
    switchToLight: string;
    languageLabel: string;
  };
  hero: {
    eyebrow: string;
    headlinePrefix: string;
    headlineAccent: string;
    headlineSuffix: string;
    lead: string;
    prereqPrefix: string;
    prereqLink: string;
    prereqSuffix: string;
    primaryCta: string;
    secondaryCta: string;
    supportedLabel: string;
    acpNote: string;
    stage: {
      hostLabel: string;
      statusLive: string;
      statusApproved: string;
      statusDenied: string;
      statusStopped: string;
      workspaceBadge: string;
      userPrompt: string;
      thinkingSummary: string;
      assistantReply: string;
      diffFile: string;
      diffStatusPending: string;
      diffStatusDone: string;
      approvalApp: string;
      approvalTitle: string;
      approvalCommand: string;
      approvalMeta: string;
      btnApprove: string;
      btnDeny: string;
      btnStop: string;
      btnReset: string;
      approvedReceipt: string;
      deniedReceipt: string;
      stoppedReceipt: string;
      tryHint: string;
    };
  };
  metrics: Array<{
    value: string;
    label: string;
    detail: string;
  }>;
  topology: {
    index: string;
    eyebrow: string;
    title: string;
    lead: string;
    nodes: {
      workstation: {
        badge: string;
        title: string;
        subtitle: string;
        bullets: string[];
      };
      gateway: {
        badge: string;
        title: string;
        subtitle: string;
        bullets: string[];
      };
      clients: {
        badge: string;
        title: string;
        subtitle: string;
        bullets: string[];
      };
    };
    linkOutboundTop: string;
    linkOutboundBottom: string;
    linkClientsTop: string;
    linkClientsBottom: string;
    pillars: Array<{
      title: string;
      body: string;
      helpTip?: HelpTipContent;
    }>;
  };
  features: {
    index: string;
    eyebrow: string;
    title: string;
    lead: string;
    primaryCard: {
      badge: string;
      title: string;
      subtitle: string;
      items: Array<{
        title: string;
        body: string;
      }>;
    };
    sideCards: Array<{
      badge?: string;
      title: string;
      body: string;
      pill?: string;
    }>;
    milestones: {
      eyebrow: string;
      title: string;
      subtitle: string;
      changelogLink: string;
      items: RecentMilestone[];
    };
  };
  showcase: {
    index: string;
    eyebrow: string;
    title: string;
    lead: string;
    inspectHint: string;
    closeLightbox: string;
    prevImage: string;
    nextImage: string;
    themeCompareLabel: string;
    themeMint: string;
    themeForest: string;
    tabs: {
      web: {
        label: string;
        summary: string;
      };
      android: {
        label: string;
        summary: string;
      };
      runner: {
        label: string;
        summary: string;
      };
    };
    images: {
      webDesktop: ShowcaseImage;
      webMobileLight: ShowcaseImage;
      webMobileDark: ShowcaseImage;
      androidSessions: ShowcaseImage;
      androidLiveLight: ShowcaseImage;
      androidChat: ShowcaseImage;
      androidTools: ShowcaseImage;
      runnerAgents: ShowcaseImage;
      runnerUsage: ShowcaseImage;
    };
  };
  security: {
    index: string;
    eyebrow: string;
    title: string;
    lead: string;
    honestyNote: string;
    items: Array<{
      title: string;
      body: string;
    }>;
  };
  comparison: {
    index: string;
    eyebrow: string;
    title: string;
    lead: string;
    caption: string;
    columns: [string, string, string, string, string];
    rows: Array<{
      feature: string;
      agenthub: string;
      claudeRemote: string;
      ossRelays: string;
      tmuxSsh: string;
    }>;
    footnote: string;
  };
  faq: {
    index: string;
    eyebrow: string;
    title: string;
    lead: string;
    items: Array<{
      q: string;
      a: string;
    }>;
  };
  install: {
    index: string;
    eyebrow: string;
    title: string;
    lead: string;
    latestReleaseLabel: string;
    releaseNotesLink: string;
    downloadAndroid: string;
    downloadRunner: string;
    checksumsLink: string;
    githubMirrorLink: string;
    allAssetsLink: string;
    checksumNote: string;
    specsTitle: string;
    specs: Array<{
      label: string;
      value: string;
    }>;
    copyLabel: string;
    copiedLabel: string;
    tabs: {
      docker: {
        label: string;
        badge: string;
        description: string;
        steps: Array<{
          step: string;
          title: string;
          note: string;
          command?: string;
          helpTip?: HelpTipContent;
        }>;
      };
      local: {
        label: string;
        badge: string;
        description: string;
        steps: Array<{
          step: string;
          title: string;
          note: string;
          command?: string;
          helpTip?: HelpTipContent;
        }>;
      };
      source: {
        label: string;
        badge: string;
        description: string;
        steps: Array<{
          step: string;
          title: string;
          note: string;
          command?: string;
          helpTip?: HelpTipContent;
        }>;
      };
    };
  };
  footer: {
    tagline: string;
    attributionPrefix: string;
    copyright: string;
    links: Array<{
      label: string;
      href: string;
    }>;
  };
}
