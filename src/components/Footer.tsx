import type { SiteContent } from '../types/content';

interface FooterProps {
  content: SiteContent;
}

export function Footer({ content }: FooterProps) {
  const { footer } = content;

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <a href="#top" className="brand-link">
              <img
                src="./icons/agenthub-logo.png"
                alt="AgentHub logo"
                className="brand-mark"
                width={32}
                height={32}
                loading="lazy"
              />
              <span>AgentHub</span>
            </a>
            <p className="footer-tagline">{footer.tagline}</p>
            <p className="footer-meta">
              {footer.attributionPrefix}
              <a href="https://github.com/yetone/magpie" target="_blank" rel="noopener noreferrer">
                yetone/magpie
              </a>
              {' · '}
              <a href="https://github.com/stablyai/orca" target="_blank" rel="noopener noreferrer">
                stablyai/orca
              </a>
            </p>
          </div>

          <nav className="footer-links" aria-label={content.nav.footerLabel}>
            {footer.links.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
