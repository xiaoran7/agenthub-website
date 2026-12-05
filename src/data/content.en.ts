import type { SiteContent } from '../types/content';

export const contentEn: SiteContent = {
  meta: {
    title: 'AgentHub — Continue Your Official AI Coding Agents From Anywhere',
    description:
      'Open-source, self-hosted remote continuation and control plane for Claude Code, OpenAI Codex, Antigravity, and ACP v1 plugins. Single-binary Rust runner, Tailnet/LAN failover, remote usage & MCP insights, Web PWA & native Android.',
  },
  nav: {
    skipToContent: 'Skip to main content',
    primaryLabel: 'Primary',
    mobileLabel: 'Mobile',
    footerLabel: 'Footer',
    howItWorks: 'How it connects',
    features: 'Capabilities',
    showcase: 'Interfaces',
    security: 'Security',
    faq: 'Questions',
    github: 'GitHub',
    getStarted: 'Get AgentHub',
    toggleMenu: 'Toggle navigation menu',
    switchToDark: 'Switch to Forest Dark theme',
    switchToLight: 'Switch to Mint Light theme',
    languageLabel: 'Switch language',
  },
  hero: {
    eyebrow: 'MIT Open Source · Rust Runner · Zero Inbound Ports · Tailnet + Relay',
    headlinePrefix: 'Continue your coding agents ',
    headlineAccent: 'from anywhere',
    headlineSuffix: ', without exposing your desk.',
    lead: 'AgentHub connects directly to official CLI runtimes—Claude Code, OpenAI Codex (including shared app-server mode), Antigravity 2.0, Claude Desktop, and ACP v1 plugins—without inventing another reasoning loop. A ~13.5 MB Rust daemon dials outbound over Tailnet, LAN, or HTTPS Relay so you can preview live desktop sessions, review redacted diffs, browse workspaces, inspect multi-PC token spend & MCP tools, or interrupt turns from any browser or Android phone.',
    prereqPrefix: 'Already run local coding agents? ',
    prereqLink: 'Read the architecture spec',
    prereqSuffix: ' or launch the token-protected :4200 local console with zero server setup.',
    primaryCta: 'Download & Self-Host',
    secondaryCta: 'View on GitHub',
    supportedLabel: '5 native official runtimes + verified ACP v1 plugins',
    acpNote: '+ SHA-256 verified ACP v1 plugins',
    stage: {
      hostLabel: 'workstation-01 · Codex app-server',
      statusLive: 'Waiting for approval',
      statusApproved: 'Approved · Tests passing',
      statusDenied: 'Denied · Waiting for follow-up',
      statusStopped: 'Turn interrupted safely',
      workspaceBadge: 'ws-agenthub-demo',
      userPrompt:
        'Add idempotent reconnect watermark checks to Remote Relay v3, show the diff, and run the relay test suite.',
      thinkingSummary: 'Activity · 0.6s · Verified client_seq watermark boundary in relay.rs',
      assistantReply:
        'Updated OutboxFrame enqueueing to skip frames at or below ack_watermark before committing idempotently.',
      diffFile: 'relay.rs',
      diffStatusPending: 'Needs approval',
      diffStatusDone: 'Verified · 4/4 passed',
      approvalApp: 'AgentHub · Mobile Approval',
      approvalTitle: 'Codex requests permission to run tests',
      approvalCommand: 'cargo test --test relay_idempotency',
      approvalMeta: 'Tailnet WSS · ws-agenthub-demo · host_generation #14',
      btnApprove: 'Approve',
      btnDeny: 'Deny',
      btnStop: 'Interrupt',
      btnReset: 'Replay demo',
      approvedReceipt: 'ACK client_cmd_id=9f4a · 4 passed, 0 failed in 0.42s · Control remains synced.',
      deniedReceipt: 'Command rejected cleanly. Agent paused and ready for your next instruction.',
      stoppedReceipt: 'Interrupt delivered via outbound WSS. Native runtime halted without losing transcript.',
      tryHint: 'Interactive preview — click Approve, Deny, or Interrupt',
    },
  },
  metrics: [
    {
      value: '~13.5 MB',
      label: 'Rust Runner RSS',
      detail: 'Event-driven poll/WSAPoll :4200 console, native Win32 tray, 64 MiB capped DB, and 6.9x faster Codex cold scans.',
    },
    {
      value: '~8.4 MiB',
      label: 'Static Web Front-Door',
      detail: 'Vite 8 static MPA + Nginx same-origin proxy with zero-parse SSE streaming and SWR remote insights cache.',
    },
    {
      value: '0 ports',
      label: 'Inbound Exposure',
      detail: 'Outbound-only TLS/WSS with Tailnet / LAN auto-failover and optional Tailscale Serve direct connection.',
    },
    {
      value: '5 + ACP v1',
      label: 'Official Runtimes',
      detail: 'Native Antigravity 2.0, Codex (--codex-shared), Claude Code, Claude Desktop, DeepSeek + SHA-256 ACP plugins.',
    },
  ],
  topology: {
    index: '01',
    eyebrow: 'How it connects',
    title: 'Outbound over Tailnet, LAN, or Relay—straight to the gateway you control',
    lead: 'No AgentHub cloud account, no open ports on your workstation, and automatic failover between low-latency private Tailnet/LAN paths and your self-hosted HTTPS Relay.',
    nodes: {
      workstation: {
        badge: 'Local authority',
        title: 'agenthub-runner',
        subtitle: 'Single-binary Rust daemon on your dev machine',
        bullets: [
          'Owns official CLI protocols & optional --codex-shared loopback hub',
          'Hosts local-web.token protected :4200 console, Win32 tray & 64 MiB capped DB',
          'Enforces fs_guard workspace fence & scrubs API keys / MCP secrets before egress',
        ],
      },
      gateway: {
        badge: 'Self-hosted relay',
        title: 'Gateway (@agent-pulse/api)',
        subtitle: 'Docker Compose (SQLite), Systemd, or Tailscale Serve on your VPS',
        bullets: [
          'Ed25519 device auth, team role policy & HttpOnly cookie sessions',
          'Bounded 20k-event / 256 MiB replay, zero-parse SSE & live presence push',
          'SQLite SWR remote insights cache & multi-host usage aggregation',
        ],
      },
      clients: {
        badge: 'Remote surfaces',
        title: 'Web PWA & Native Android',
        subtitle: 'Desktop browser, mobile PWA, or Kotlin Compose Android app',
        bullets: [
          'Unified "Active Now" hub across PCs with inline approval actions',
          'Zero-intrusion live preview, remote folder browser & multi-PC usage/MCP console',
          'Tailnet/Relay auto-failover, Acrylic Glass UI & lock-screen redacted alerts',
        ],
      },
    },
    linkOutboundTop: 'Tailnet / LAN first · WSS fallback',
    linkOutboundBottom: '0 inbound ports · ws-* redacted',
    linkClientsTop: 'HTTPS / WSS / SSE',
    linkClientsBottom: 'Remote v3 · presence & SWR',
    pillars: [
      {
        title: 'Official protocol fidelity & shared Codex',
        body: 'Speaks native Codex app-server (with optional --codex-shared loopback sharing so CLI and mobile share one live daemon), Claude Code real-ID promotion & mobile tool approvals, Antigravity 2.0 step streaming, and ACP protocolVersion 1 directly.',
      },
      {
        title: 'Zero-intrusion preview & generation fencing',
        body: 'Opening any desktop session—even a running Antigravity or Claude turn—starts in read-only preview without stealing focus. Sending a message acquires single-writer ownership and idle leases release automatically.',
        helpTip: {
          ariaLabel: 'How zero-intrusion preview and generation fencing work',
          title: 'Preview, Takeover & Idle Release',
          points: [
            {
              lead: 'Default read-only preview:',
              detail: 'All supported engines open safely in',
              code: 'ConnectMode.PREVIEW',
            },
            {
              lead: 'Generation guard:',
              detail: 'Each write takeover increments',
              code: 'host_generation',
            },
            {
              lead: 'Automatic reclaim:',
              detail: 'Borrowed Codex leases release after 5m idle; exclusive idle processes reclaim after',
              code: '600s',
            },
          ],
        },
      },
      {
        title: 'Multi-path Tailnet / LAN auto-failover',
        body: 'Runner and Android probe private Tailnet or LAN endpoints first, switch to public HTTPS Relay in milliseconds when away, and return to the low-latency primary path automatically once reachable.',
        helpTip: {
          ariaLabel: 'How Tailnet and LAN multi-path failover works',
          title: 'Multi-Endpoint Transport Routing',
          points: [
            {
              lead: 'Runner routing:',
              detail: 'Prefer private addresses with a 4s fast probe via',
              code: '--preferred-server',
            },
            {
              lead: 'Zero public gateway port:',
              detail: 'Expose your gateway privately on Tailnet with',
              code: 'tailscale serve --https=3443',
            },
            {
              lead: 'Android failover:',
              detail: 'Encrypted fallback URL retries primary automatically via',
              code: 'fallbackGatewayBase',
            },
          ],
        },
      },
      {
        title: 'Watermark replay & poison quarantine',
        body: 'Network drops or gateway restarts never lose turns or double-run side-effect commands, and malformed provider payloads are isolated automatically instead of wedging a workstation.',
        helpTip: {
          ariaLabel: 'How watermark replay and poison-frame quarantine work',
          title: 'Idempotent Ledger & Self-Healing Outbox',
          points: [
            {
              lead: 'Durable command keys:',
              detail: 'Every write action deduplicates on',
              code: 'client_cmd_id',
            },
            {
              lead: 'Gapless resume:',
              detail: 'Reconnects stream only frames above',
              code: 'ack_watermark',
            },
            {
              lead: 'Poison isolation:',
              detail: 'Repeated 1008 policy rejections strip unsafe raw fields while keeping',
              code: 'seq',
            },
          ],
        },
      },
    ],
  },
  features: {
    index: '02',
    eyebrow: 'Capabilities',
    title: 'Desk-grade agent control, remote insights, and native mobile craft',
    lead: 'Built for multi-machine engineering—check running turns from a unified live hub, inspect cross-PC token spend and MCP servers on your phone, or authorize a new workspace folder remotely.',
    primaryCard: {
      badge: 'Remote Continuation & Control',
      title: 'Full turn lifecycle across every online workstation',
      subtitle: 'Watch desktop work unfold without interrupting it, and step in the second your decision matters.',
      items: [
        {
          title: 'Zero-intrusion preview & send-to-takeover',
          body: 'Inspect any historical or live desktop-running session (Antigravity, Codex, Claude, ACP) read-only first; takeover runs only when you send a follow-up.',
        },
        {
          title: '60 FPS chunked streaming & merged activity',
          body: 'Deterministic 16-line chunked rendering, default-collapsed reasoning, merged tool activity cards, and position-preserving scroll keep long sessions fluid.',
        },
        {
          title: 'Redacted diffs, approvals & two-row composer',
          body: 'Review <=64 KiB diffs, answer Claude & Codex tool approvals or multi-select prompts, switch model/effort inline, see bubble delivery status, and hit thumb-zone stop.',
        },
        {
          title: 'Unified "Active Now" hub & flat agent feed',
          body: 'Aggregate Waiting-for-You (inline Approve/Deny), Running, and Taken-Over sessions across all PCs alongside an icon-first chronological feed with live SSE presence.',
        },
        {
          title: 'Remote workspace folder browser',
          body: 'Browse workstation drives, create folders, and authorize new opaque ws-* workspaces directly from Web or Android—guarded by Rust fs_guard.',
        },
        {
          title: 'Heads-up & lock-screen redacted alerts',
          body: 'High-priority cross-app reply and approval banners, lock-screen redacted notifications that require unlock, deep-link recovery, and optional ntfy push.',
        },
      ],
    },
    sideCards: [
      {
        badge: 'Remote & Local Insights',
        title: 'Multi-PC Usage, Heatmaps & MCP / Skills / Hooks',
        body: 'Track spend, net tokens, accurate cache hit rates, subagent rollups, Magpie rate-card parity, and high-contrast emerald heatmaps (16-day, 16/20-week, 53-week) across every PC—on Android, Web, and :4200—preloaded via Gateway SWR cache with offline snapshots and secret-scrubbed MCP/Skills/Hooks inspection.',
      },
      {
        badge: 'Extensible Runtimes',
        title: '5 Native Cores + Remote ACP v1 Plugins',
        body: 'Native Antigravity 2.0, OpenAI Codex (--codex-shared), Claude Code, Claude Desktop, and DeepSeek Harness—plus SHA-256 verified ACP protocolVersion 1 plugins (Gemini CLI, Grok Build, ZCode) you can install, toggle, or uninstall right from phone or Web.',
      },
      {
        badge: 'Android & Web Craft',
        title: 'Acrylic Glass, Dynamic Wallpapers & Themes',
        pill: 'Active Now',
        body: 'Paired Mint Light and Forest Dark design tokens across Web and Android, app-wide frosted Acrylic Glass translucency (API 31+ backdrop blur), custom GIF/WebP/looping-video & Aurora/Stardust live chat wallpapers, and local custom profile avatars.',
      },
    ],
    milestones: {
      eyebrow: 'Recent Evolution · v2.8.11 → v2.8.39',
      title: '29 releases of cross-platform polish since launch',
      subtitle: 'Every capability on this page reflects shipped code across Rust Runner, Gateway API, Web PWA, and Kotlin Android.',
      changelogLink: 'Read full changelog',
      items: [
        {
          version: 'v2.8.39',
          date: '2026-12-05',
          title: 'Active Sessions Hub, Acrylic Glass & Dynamic Wallpapers',
          summary:
            'Unified cross-PC "Active Now" screen with inline approvals, app-wide Acrylic Glass blur, GIF/WebP/video & preset dynamic wallpapers, custom avatars, and high-priority heads-up reply notifications.',
          tags: ['Android', 'Runner'],
        },
        {
          version: 'v2.8.36–38',
          date: '2026-12-04',
          title: 'Hot-Path Engine, SWR Usage Preload & Two-Row Composer',
          summary:
            '6.9x faster Codex cold scans, poll/WSAPoll :4200 server, 64 MiB capped local DB, 16-line chunked Android streaming, background SWR usage summary preload, in-composer model picker, and inline bubble states.',
          tags: ['Performance', 'Full-Stack'],
        },
        {
          version: 'v2.8.22–27',
          date: '2026-12-01',
          title: 'Remote Usage/MCP Insights, Universal Preview & Agent Feed',
          summary:
            'Brought multi-PC usage analytics, Magpie rate-card parity, secret-scrubbed MCP/Skills/Hooks, and remote ACP plugin controls to Android & Web; unified zero-intrusion preview, live presence SSE, and flat agent-icon feeds.',
          tags: ['Insights', 'Web & Mobile'],
        },
        {
          version: 'v2.8.11–21',
          date: '2026-11-28',
          title: 'Tailnet Failover, Shared Codex, Remote FS & ACP v1',
          summary:
            'Added Tailnet/LAN multi-path auto-failover, --codex-shared loopback hub, fs_guard remote folder browser, local-web.token :4200 auth, outbox poison quarantine, and ACP protocolVersion 1 alignment.',
          tags: ['Transport', 'Security'],
        },
      ],
    },
  },
  showcase: {
    index: '03',
    eyebrow: 'Real Interfaces',
    title: 'Unretouched captures across Web PWA, native Android, and Local Runner',
    lead: 'Captured directly from AgentHub running real multi-turn sessions on sanitized demo workspaces—with path redaction active. Click any screen to inspect full resolution.',
    inspectHint: 'Click to inspect',
    closeLightbox: 'Close preview',
    prevImage: 'Previous capture',
    nextImage: 'Next capture',
    themeCompareLabel: 'Real capture theme preview:',
    themeMint: 'Mint Light',
    themeForest: 'Forest Dark',
    tabs: {
      web: {
        label: 'Web Remote PWA',
        summary: 'Desktop cockpit + responsive mobile PWA served from ~8.4 MiB Nginx with flat agent feeds and remote Usage/MCP insights.',
      },
      android: {
        label: 'Native Android',
        summary: 'Kotlin + Jetpack Compose Remote v3 app with Active Sessions Hub, Mint/Forest & Acrylic Glass themes, dynamic wallpapers, and thumb-zone controls.',
      },
      runner: {
        label: 'Local Runner (:4200)',
        summary: 'Event-driven Rust console protected by local-web.token—covering runtime discovery, ACP v1 plugins, and SQLite usage analytics.',
      },
    },
    images: {
      webDesktop: {
        id: 'web-desktop',
        src: './media/web-desktop-dark.png',
        alt: 'AgentHub desktop Web Remote cockpit showing multi-host session list, Codex reply, and inline before/after Rust diff card',
        caption: 'Desktop Web Remote cockpit — multi-host sessions, foldable thinking, and inline Rust diff',
        tag: 'Web Desktop · Forest Dark',
        width: 2240,
        height: 1560,
        kind: 'desktop',
      },
      webMobileLight: {
        id: 'web-mobile-light',
        src: './media/web-mobile-light.png',
        alt: 'AgentHub mobile Web PWA in Mint Light theme displaying SHA-256 ACP security check and completed command card',
        caption: 'Mobile Web PWA (Mint Light) — security audit stream & command card',
        tag: 'Web Mobile · Mint Light',
        width: 1080,
        height: 1480,
        kind: 'mobile',
      },
      webMobileDark: {
        id: 'web-mobile-dark',
        src: './media/web-mobile-dark.png',
        alt: 'AgentHub mobile Web PWA in Forest Dark theme displaying the same synced session',
        caption: 'Mobile Web PWA (Forest Dark) — paired low-glare tokens',
        tag: 'Web Mobile · Forest Dark',
        width: 1080,
        height: 1480,
        kind: 'mobile',
      },
      androidSessions: {
        id: 'android-sessions',
        src: './media/android-sessions.png',
        alt: 'AgentHub Android app showing multi-host session list grouped by day with bottom floating launch pill',
        caption: 'Multi-host session list & thumb-zone launch bar',
        tag: 'Sessions · Forest Dark',
        width: 1080,
        height: 2400,
        kind: 'mobile',
      },
      androidLiveLight: {
        id: 'android-live-light',
        src: './media/android-antigravity-light.png',
        alt: 'AgentHub Android app in Mint Light theme streaming a live Antigravity turn with merged tool activity card, redacted local path placeholder, and thinking effort picker',
        caption: 'Antigravity live stream & path redaction',
        tag: 'Antigravity · Mint Light',
        width: 756,
        height: 1560,
        kind: 'mobile-light',
      },
      androidChat: {
        id: 'android-chat',
        src: './media/android-chat.png',
        alt: 'AgentHub Android app showing active session takeover banner, foldable thinking, and 4 verified tool executions',
        caption: 'Live session takeover with explicit hand-back control',
        tag: 'Takeover · Forest Dark',
        width: 1080,
        height: 2400,
        kind: 'mobile',
      },
      androidTools: {
        id: 'android-tools',
        src: './media/android-tools.png',
        alt: 'AgentHub Android bottom sheet displaying expandable command logs for cargo test, gradlew, and acp verify',
        caption: 'Expandable tool timeline & terminal output sheet',
        tag: 'Tool Logs · Forest Dark',
        width: 1080,
        height: 2400,
        kind: 'mobile',
      },
      runnerAgents: {
        id: 'runner-agents',
        src: './media/runner-agents.png',
        alt: 'AgentHub local Rust Runner :4200 console displaying the 5 official runtime detection cards and session counts',
        caption: 'Official runtime discovery matrix on local :4200 console',
        tag: 'Runtime Matrix',
        width: 1640,
        height: 1080,
        kind: 'runner',
      },
      runnerUsage: {
        id: 'runner-usage',
        src: './media/runner-usage.png',
        alt: 'AgentHub local Runner UsageIndexDb analytics view showing requests, tokens, cost, cache hit rate, model breakdown, and 53-week heatmap',
        caption: 'Cold/hot SQLite UsageIndexDb — tokens, cache hit rate & 53-week heatmap',
        tag: 'Usage Ledger',
        width: 2080,
        height: 1640,
        kind: 'runner',
      },
    },
  },
  security: {
    index: '04',
    eyebrow: 'Security & Privacy',
    title: 'Zero hosted cloud, zero uploaded secrets, auditable at every boundary',
    lead: 'AI coding tools touch your core repositories. AgentHub keeps your local Rust runner as the sole trust boundary—never routing credentials through a third-party SaaS.',
    honestyNote:
      'Transparency note: optional conveniences such as VAPID Web Push, email alerts, or self-hosted ntfy push remain disabled until you explicitly configure them on your own infrastructure. Zero telemetry phones home.',
    items: [
      {
        title: 'Zero-port workstations & private Tailscale Serve option',
        body: 'agenthub-runner never listens on a public port—it dials outbound over TLS/WSS. Pair with Tailscale Serve to keep even your self-hosted Gateway off the public internet.',
      },
      {
        title: 'Local-only provider keys & Remote Insights secret scrubbing',
        body: 'Anthropic, OpenAI, Google, and local proxy tokens remain inside official CLI runtimes. Remote MCP capability queries strip env/header secret values to key names, scrub URL credentials, and hide sensitive CLI flags before egress.',
      },
      {
        title: 'ws-* path redaction, fs_guard fence & poison quarantine',
        body: 'Local paths map to opaque ws-* IDs and diffs cap at <=64 KiB. Remote folder browsing is fenced by fs_guard—blocking .ssh, .gnupg, .aws, .kube, .agenthub, UNC/system roots, and escaping symlinks—while outbox quarantine isolates malformed frames.',
      },
      {
        title: 'Ed25519 auth, local :4200 tokens, role policy & lock-screen redaction',
        body: 'Runners sign with Ed25519, the embedded :4200 console requires per-instance local-web.token (0600/SDDL) + SameSite=Strict cookies, team role policy blocks non-owner unsandboxed takeovers, and Android redacts lock-screen alerts until unlocked.',
      },
      {
        title: 'SHA-256 verified ACP v1 plugin authority',
        body: 'Dynamic ACP protocolVersion 1 plugins under ~/.agenthub/plugins/ are digest-verified before launch and executed inside a bounded worker pool so unverified binaries cannot hook sessions.',
      },
    ],
  },
  faq: {
    index: '05',
    eyebrow: 'Questions',
    title: 'Straight answers before you deploy',
    lead: 'Practical details on self-hosting, Tailnet failover, remote usage insights, and how AgentHub works beside your desktop IDE and CLI tools.',
    items: [
      {
        q: 'Why use AgentHub instead of raw SSH or Termux on my phone?',
        a: 'Terminal multiplexers cram 120-column ANSI streams onto a 6-inch screen and make reviewing diffs or approving tool prompts painful. AgentHub speaks each agent’s structured protocol directly, giving you zero-intrusion live previews, merged activity cards, red/green diffs, cross-host "Active Now" triage, remote folder browsing, and lock-screen redacted alerts.',
      },
      {
        q: 'Do I have to run a public Gateway server?',
        a: 'Only if you want remote access over the public internet—and even then, one Docker Compose stack with Node 22 built-in SQLite (zero external Postgres) is enough. If your devices share a Tailnet, you can run Tailscale Serve privately with zero public ports. For local-only runtime discovery, ACP plugins, and usage analytics, run agenthub-runner web with no server at all.',
      },
      {
        q: 'Which official AI coding agents are supported?',
        a: 'Out of the box, AgentHub ships 5 core native slots: Google Antigravity 2.0 (agy), OpenAI Codex (with optional --codex-shared loopback hub), Claude Code, Claude Desktop, and DeepSeek Harness. Additional runtimes such as Gemini CLI, Grok Build, ZCode, and custom adapters plug in via SHA-256 verified ACP protocolVersion 1 plugins—manageable remotely from Web or Android.',
      },
      {
        q: 'Can I check Token usage, costs, and MCP/Skills from my phone?',
        a: 'Yes. Remote Insights aggregates multi-PC and per-host spend, net tokens (with subagent rollups and accurate cache hit rates), Magpie rate-card parity, emerald activity heatmaps, and secret-scrubbed MCP/Skills/Hooks inventories directly in Android and Web—preloaded via Gateway SQLite SWR caching with offline snapshot fallback.',
      },
      {
        q: 'What happens when I move between my desk and my phone?',
        a: 'Every supported engine opens in non-intrusive read-only preview first—even while Antigravity or Claude is actively generating on your desktop. Write takeover triggers only when you send a prompt, protected by host_generation fencing. Idle borrowed Codex leases release automatically after 5 minutes (exclusive processes after 600s), or enable --codex-shared so desktop CLI and mobile share one live app-server.',
      },
      {
        q: 'How does AgentHub handle switching between home Wi-Fi, Tailnet, and mobile data?',
        a: 'Both agenthub-runner and the Android app support multi-endpoint routing (preferred_gateways / fallbackGatewayBase). They probe private Tailnet or LAN routes first, fail over to your public HTTPS Relay within seconds when off-network, and automatically return to the low-latency primary path when reachable—without dropping confirmed turns.',
      },
      {
        q: 'What license is AgentHub under, and what upstream projects inspired it?',
        a: 'AgentHub is open source under the MIT License with zero SaaS subscription gates. Its embedded :4200 console tokens, vendor icon set, and usage ledger build transparently upon yetone/magpie (MIT), while the Android mobile ergonomics draw inspiration from stablyai/orca (Apache 2.0 / MIT).',
      },
    ],
  },
  install: {
    index: '06',
    eyebrow: 'Get Started',
    title: 'Run locally in seconds, or self-host your full remote stack',
    lead: 'Grab prebuilt binaries from GitHub Releases or spin up the zero-external-database Docker Compose gateway on your VPS, homelab, or private Tailnet.',
    latestReleaseLabel: 'Latest GitHub release',
    releaseNotesLink: 'Release notes',
    downloadAndroid: 'Download Android APK',
    downloadRunner: 'Download Windows Runner',
    allAssetsLink: 'Browse all builds & SHA-256 checksums on GitHub',
    checksumNote: 'Prebuilt Windows x64 Runner + signed Android APK ship with SHA-256 manifests on every GitHub release tag.',
    specsTitle: 'Runtime footprint & stack',
    specs: [
      { label: 'Runner binary', value: 'Windows x64 / macOS / Linux (~13.5 MB RSS · 64 MiB DB cap)' },
      { label: 'Gateway stack', value: 'Docker Compose · Node >=22 SQLite · Tailnet/LAN failover' },
      { label: 'Mobile app', value: 'Android 8.0+ · Kotlin Compose · Acrylic & Dynamic Wallpapers' },
      { label: 'Security', value: 'MIT · Zero telemetry · Local token auth · SHA-256 sums' },
    ],
    copyLabel: 'Copy',
    copiedLabel: 'Copied',
    tabs: {
      docker: {
        label: 'Docker Self-Host',
        badge: 'Recommended · Pure SQLite',
        description: 'Zero external database required. Launches Gateway API + ~8.4 MiB Nginx static Web PWA together (public HTTPS or private Tailscale Serve).',
        steps: [
          {
            step: '1',
            title: 'Clone & configure your gateway secret',
            note: 'Copy the self-host env template and set a 32-byte random login rate-limit secret.',
            helpTip: {
              ariaLabel: 'How to generate the gateway secret',
              title: 'Environment Secret Checklist',
              points: [
                {
                  lead: 'Required variable:',
                  detail: 'Set a >=32-byte base64url string for',
                  code: 'AGENT_PULSE_LOGIN_RATE_LIMIT_SECRET',
                },
                {
                  lead: 'Quick generate:',
                  detail: 'Run',
                  code: 'openssl rand -base64 32',
                },
                {
                  lead: 'File mode:',
                  detail: 'Keep the env file readable only by owner with',
                  code: 'chmod 600 deploy/docker.env',
                },
              ],
            },
            command:
              'git clone https://github.com/xiaoran7/agenthub.git && cd agenthub\ncp deploy/docker.env.selfhost.example deploy/docker.env\nchmod 600 deploy/docker.env',
          },
          {
            step: '2',
            title: 'Start the self-hosted stack',
            note: 'Publishes the unified Web + same-origin API front-door on port 3000; place behind HTTPS reverse proxy or Tailscale Serve.',
            command:
              'docker compose --env-file deploy/docker.env \\\n  -f deploy/docker-compose.selfhost.yml up -d --build',
          },
          {
            step: '3',
            title: 'Pair your workstation runner & phone',
            note: 'Run agenthub-runner daemon on your dev PC (optionally with Tailnet preference or shared Codex mode), then open Web PWA or Android.',
            helpTip: {
              ariaLabel: 'Optional Runner multi-path and shared Codex flags',
              title: 'Optional Runner Flags',
              points: [
                {
                  lead: 'Tailnet / LAN priority:',
                  detail: 'Dial private endpoint first with automatic Relay fallback via',
                  code: '--preferred-server https://node.ts.net:3443',
                },
                {
                  lead: 'Shared Codex hub:',
                  detail: 'Share one live app-server with desktop Codex CLI using',
                  code: '--codex-shared',
                },
                {
                  lead: 'Idle process reclaim:',
                  detail: 'Tune exclusive idle process cleanup (default 600s) via',
                  code: 'AGENTHUB_MANAGED_PROCESS_IDLE_SECONDS',
                },
              ],
            },
            command: 'agenthub-runner daemon',
          },
        ],
      },
      local: {
        label: 'Local Console Only',
        badge: 'No server needed',
        description: 'Use the single-binary Rust runner purely on your workstation for runtime discovery, ACP v1 plugins, and SQLite usage analytics.',
        steps: [
          {
            step: '1',
            title: 'Download or build agenthub-runner',
            note: 'Unzip the Windows x64 archive from GitHub Releases (or compile with Cargo on macOS / Linux).',
            command: 'agenthub-runner --version',
          },
          {
            step: '2',
            title: 'Launch the token-protected :4200 dashboard',
            note: 'Starts the event-driven local console protected by per-instance local-web.token (tray menu unlocks automatically) and scans runtimes & usage.',
            command: 'agenthub-runner web',
          },
          {
            step: '3',
            title: 'Optional: run quietly in the system tray',
            note: 'Keep background session indexing and on-demand WebView2 UI ready at ~13.5 MB RSS with zero console flash.',
            command: 'agenthub-runner daemon',
          },
        ],
      },
      source: {
        label: 'Build From Source',
        badge: 'Node >=22 · Rust 2024',
        description: 'Hack on the monorepo locally with full Rust workspace tests and Vite hot reload.',
        steps: [
          {
            step: '1',
            title: 'Install workspace dependencies',
            note: 'Requires Node.js >= 22 and a current Rust 2024 toolchain.',
            command: 'git clone https://github.com/xiaoran7/agenthub.git && cd agenthub\nnpm ci',
          },
          {
            step: '2',
            title: 'Start Gateway API, Vite Web UI & Rust Runner',
            note: 'Each layer communicates over documented Remote v3 & IPC v2 contracts.',
            command:
              'npm start --workspace @agent-pulse/api\nnpm run dev --workspace @agent-pulse/web\ncargo run -p agenthub-runner -- daemon',
          },
          {
            step: '3',
            title: 'Run verification gates',
            note: 'Enforces clippy zero-warnings, TypeScript checks, line limits, and protocol tests.',
            command: 'cargo test --workspace && npm run typecheck && npm test',
          },
        ],
      },
    },
  },
  footer: {
    tagline: 'Open-source remote continuation and control plane for official AI coding agents.',
    attributionPrefix: 'Built by Tanner · MIT License · Upstream acknowledgments: ',
    copyright: 'AgentHub Project',
    links: [
      { label: 'GitHub', href: 'https://github.com/xiaoran7/agenthub' },
      { label: 'Releases', href: 'https://github.com/xiaoran7/agenthub/releases' },
      { label: 'Changelog', href: 'https://github.com/xiaoran7/agenthub/blob/main/docs/CHANGELOG.md' },
      { label: 'Architecture', href: 'https://github.com/xiaoran7/agenthub/blob/main/docs/ARCHITECTURE.md' },
      { label: 'Sync Protocol', href: 'https://github.com/xiaoran7/agenthub/blob/main/docs/SYNC_PROTOCOL.md' },
      { label: 'Deployment', href: 'https://github.com/xiaoran7/agenthub/blob/main/docs/DEPLOYMENT.md' },
      { label: 'License (MIT)', href: 'https://github.com/xiaoran7/agenthub/blob/main/LICENSE' },
    ],
  },
};
