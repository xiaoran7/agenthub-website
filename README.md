# AgentHub Website

Official promotional website for **[AgentHub](https://github.com/xiaoran7/agenthub)** — the open-source, self-hosted remote continuation and control plane for official AI coding agents.

## Highlights

- **Editorial Mint Light & Forest Dark Dual Theme**: Defaults to AgentHub's signature Mint Light (`#F5F9F6` + `#1A6B54`) with one-click switching to Forest Dark (`#0C100E` + `#8EE5A1`) backed by native CSS `color-scheme` and `light-dark()`.
- **Bilingual (EN / 简体中文)**: Defaults to English for GitHub / Show HN audiences with instant persistent Simplified Chinese toggle.
- **Interactive Hero Stage**: Live clickable remote permission approval demo (`Approve`, `Deny`, `Interrupt`, `Replay`).
- **Authentic Multi-Surface Showcase**: Unretouched 2x captures of Web Remote PWA (desktop & mobile Mint/Forest comparison), Native Android Compose client, and Local Rust Runner (`:4200`) with a native `<dialog closedby="any">` lightbox.
- **Live GitHub Releases Integration**: Fetches the latest tag, date, and direct Windows Runner / Android APK asset links from `xiaoran7/agenthub`, with graceful offline fallback.

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run typecheck
npm run build
npm run preview
```

## Deployment

- **GitHub Pages**: Push to `main` — `.github/workflows/pages.yml` builds and deploys `dist/` automatically.
- **Docker + Nginx**:
  ```bash
  docker compose -f deploy/docker-compose.yml up -d --build
  ```
  Serves the static site on `127.0.0.1:8088` with read-only rootfs, gzip, immutable asset caching, CSP, and security headers.

## License

MIT License — Built by Tanner.
