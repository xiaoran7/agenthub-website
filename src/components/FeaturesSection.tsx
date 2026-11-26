import {
  Activity,
  FileDiff,
  Gauge,
  Layers,
  MessageSquareMore,
  OctagonAlert,
  Puzzle,
  Radio,
} from 'lucide-react';
import type { SiteContent } from '../types/content';

interface FeaturesSectionProps {
  content: SiteContent;
}

const SUBITEM_ICONS = [Activity, FileDiff, MessageSquareMore, OctagonAlert];
const SIDE_ICONS = [Gauge, Puzzle, Layers];

export function FeaturesSection({ content }: FeaturesSectionProps) {
  const { features } = content;

  return (
    <section id="features" className="section">
      <div className="container">
        <div className="section-header reveal-on-scroll">
          <div className="section-eyebrow">
            <span className="section-index">{features.index}</span>
            <span>{features.eyebrow}</span>
          </div>
          <h2 className="section-title">{features.title}</h2>
          <p className="section-lead">{features.lead}</p>
        </div>

        <div className="bento-grid reveal-on-scroll">
          <article className="bento-primary">
            <div className="bento-badge">
              <Radio size={15} strokeWidth={2.1} />
              <span>{features.primaryCard.badge}</span>
            </div>
            <h3>{features.primaryCard.title}</h3>
            <p className="bento-primary-sub">{features.primaryCard.subtitle}</p>

            <div className="bento-subgrid">
              {features.primaryCard.items.map((item, idx) => {
                const Icon = SUBITEM_ICONS[idx % SUBITEM_ICONS.length];
                return (
                  <div key={item.title} className="bento-subitem">
                    <div className="bento-subitem-icon" aria-hidden="true">
                      <Icon size={20} strokeWidth={1.9} />
                    </div>
                    <h4>{item.title}</h4>
                    <p>{item.body}</p>
                  </div>
                );
              })}
            </div>
          </article>

          <div className="bento-side-stack">
            {features.sideCards.map((card, idx) => {
              const Icon = SIDE_ICONS[idx % SIDE_ICONS.length];
              return (
                <article key={card.title} className="bento-side-card">
                  <div className="bento-side-head">
                    <span className="bento-badge" style={{ marginBottom: 0 }}>
                      <Icon size={15} strokeWidth={2} />
                      <span>{card.badge}</span>
                    </span>
                    {card.pill && <span className="needs-pill">{card.pill}</span>}
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
