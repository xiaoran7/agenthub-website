import { EyeOff, Fingerprint, KeyRound, LockKeyhole, ShieldCheck } from 'lucide-react';
import type { SiteContent } from '../types/content';
import { ComparisonSection } from './ComparisonSection';

interface SecurityFaqSectionProps {
  content: SiteContent;
}

const SECURITY_ICONS = [ShieldCheck, KeyRound, EyeOff, Fingerprint, LockKeyhole];

export function SecurityFaqSection({ content }: SecurityFaqSectionProps) {
  const { security, faq } = content;

  return (
    <>
      <section id="security" className="section">
        <div className="container">
          <div className="split-section">
            <div className="split-sticky reveal-on-scroll">
              <div className="section-eyebrow">
                <span className="section-index">{security.index}</span>
                <span>{security.eyebrow}</span>
              </div>
              <h2 className="section-title">{security.title}</h2>
              <p className="section-lead">{security.lead}</p>
              <div className="honesty-callout">{security.honestyNote}</div>
            </div>

            <div className="security-list reveal-on-scroll">
              {security.items.map((item, idx) => {
                const Icon = SECURITY_ICONS[idx % SECURITY_ICONS.length];
                return (
                  <div key={item.title} className="security-row">
                    <span className="security-icon" aria-hidden="true">
                      <Icon size={20} strokeWidth={1.9} />
                    </span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.body}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <ComparisonSection content={content} />

      <section id="faq" className="section">
        <div className="container">
          <div className="split-section">
            <div className="split-sticky reveal-on-scroll">
              <div className="section-eyebrow">
                <span className="section-index">{faq.index}</span>
                <span>{faq.eyebrow}</span>
              </div>
              <h2 className="section-title">{faq.title}</h2>
              <p className="section-lead">{faq.lead}</p>
            </div>

            <dl className="faq-list reveal-on-scroll">
              {faq.items.map((entry) => (
                <div key={entry.q} className="faq-item">
                  <dt>{entry.q}</dt>
                  <dd>{entry.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
