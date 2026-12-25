# AgentHub Website

Official promotional website for **[AgentHub](https://github.com/xiaoran7/agenthub)** — the open-source, self-hosted remote continuation and control plane for official AI coding agents.

- Live site: [https://agenthub.tannerlab.xyz](https://agenthub.tannerlab.xyz)
- Main repository: [xiaoran7/agenthub](https://github.com/xiaoran7/agenthub)
- Install AgentHub: [Runner / Android release assets](https://github.com/xiaoran7/agenthub/releases) and [self-hosted deployment guide](https://github.com/xiaoran7/agenthub/blob/main/docs/DEPLOYMENT.md)
- Search and AI retrieval: [llms.txt](public/llms.txt), [llms-full.txt](public/llms-full.txt), [robots.txt](public/robots.txt), [sitemap.xml](public/sitemap.xml)

This repository builds the promotional site, not the Runner or Android application.

## Highlights

- **Editorial Mint Light & Forest Dark Dual Theme**: Defaults to AgentHub's Mint Light (`#F3F8F5` + `#176650`) with one-click switching to Forest Dark (`#0B0F0D` + `#8EE5A1`) backed by native CSS `color-scheme` and `light-dark()`.
- **Build-Time Static Prerendering (SSG) & SEO / GEO / AEO Ready**: Prerenders full semantic HTML (`~80 KB` index), embeds `@graph` JSON-LD (`SoftwareApplication`, `WebSite`, `FAQPage`, `HowTo`), includes a container-query responsive comparison matrix, and publishes `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/llms-full.txt`, and a 1200×630 `/og-cover.png`.
- **Bilingual (EN / 简体中文)**: Defaults to English for GitHub / Show HN audiences with instant persistent Simplified Chinese switching.
- **v2.8.66 Feature Coverage**: Highlights Google FCM zero-persistent-bar push, `@xiaoran7/agenthub-remote-core` SSOT, inline chat images, 100x+ Runner memory/I/O optimization, Tailnet/LAN multi-path auto-failover, universal zero-intrusion live preview, `--codex-shared` loopback sharing, Remote Insights (multi-PC usage, heatmaps & secret-scrubbed MCP/Skills/Hooks on Android & Web), unified "Active Now" hub, Acrylic Glass & dynamic wallpapers, `fs_guard` remote folder browser, and ACP `protocolVersion: 1` plugins.
- **Interactive Hero Stage**: Live clickable remote permission approval demo (`Approve`, `Deny`, `Interrupt`, `Replay`).
- **Authentic Multi-Surface Showcase**: Unretouched captures of Web Remote PWA (desktop & mobile Mint/Forest comparison), Native Android Compose client (including Mint Light live Antigravity stream with active path redaction), and Local Rust Runner (`:4200`) with a native `<dialog closedby="any">` lightbox.
- **Direct Site Releases & Live GitHub Sync**: Serves direct Windows x64 Runner, signed Android APK, and SHA-256 manifests under `/releases/` (backed by `/releases/latest.json`) and automatically stays in sync with `xiaoran7/agenthub` GitHub Releases.

## Development

```bash
npm install
npm run dev
```

## Static Build & Deployment

This project compiles to pure static files under `dist/` — no runtime server or Docker container is required.

```bash
npm run typecheck
npm run build
```

Deploy `dist/` to any static host:
- **Nginx / OpenResty**: Copy `dist/` to your site root and adapt [deploy/openresty.conf.example](deploy/openresty.conf.example).
- Pushes to `main` run the [website build](.github/workflows/pages.yml). To publish `dist/`, enable GitHub Pages with GitHub Actions as the source and run the workflow manually.

## License

MIT License — Built by Tanner.
