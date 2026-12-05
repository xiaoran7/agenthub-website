import {
  Activity,
  ArrowUpRight,
  BellRing,
  Eye,
  FileDiff,
  FolderOpen,
  Gauge,
  Layers,
  Puzzle,
  Radio,
  Sparkles,
} from 'lucide-react';
import type { SiteContent } from '../types/content';

interface FeaturesSectionProps {
  content: SiteContent;
}

const SUBITEM_ICONS = [Eye, Activity, FileDiff, Layers, FolderOpen, BellRing];
const SIDE_ICONS = [Gauge, Puzzle, Sparkles];

const ACP_PLUGINS = [
  { name: 'Gemini CLI', icon: './icons/geminicli-color.svg' },
  { name: 'Grok Build', icon: './icons/grok.svg' },
  { name: 'ZCode', icon: './icons/zcode.png' },
];

const CHANGELOG_URL = 'https://github.com/xiaoran7/agenthub/blob/main/docs/CHANGELOG.md';

export function FeaturesSection({ content }: FeaturesSectionProps) {
  const { features } = content;
  const { milestones } = features;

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
              <Radio size={15} strokeWidth={2.1} aria-hidden="true" />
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
                      <Icon size={19} strokeWidth={1.9} />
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
                    <span className="bento-badge">
                      <Icon size={15} strokeWidth={2} aria-hidden="true" />
                      <span>{card.badge}</span>
                    </span>
                    {card.pill && <span className="needs-pill">{card.pill}</span>}
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>

                  {idx === 1 && (
                    <ul className="acp-plugin-strip">
                      {ACP_PLUGINS.map((plugin) => (
                        <li key={plugin.name} className="acp-mini-chip">
                          <img
                            src={plugin.icon}
                            alt=""
                            width={15}
                            height={15}
                            loading="lazy"
                            aria-hidden="true"
                          />
                          <span>{plugin.name}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        <div className="milestones-band reveal-on-scroll">
          <div className="milestones-head">
            <div>
              <div className="milestones-eyebrow">{milestones.eyebrow}</div>
              <h3 className="milestones-title">{milestones.title}</h3>
              <p className="milestones-subtitle">{milestones.subtitle}</p>
            </div>
            <a
              href={CHANGELOG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="milestones-link"
            >
              <span>{milestones.changelogLink}</span>
              <ArrowUpRight size={15} strokeWidth={2.1} aria-hidden="true" />
            </a>
          </div>

          <div className="milestones-grid">
            {milestones.items.map((item) => (
              <article key={item.version} className="milestone-card">
                <div className="milestone-meta">
                  <span className="version-pill">{item.version}</span>
                  <time className="milestone-date" dateTime={item.date}>
                    {item.date}
                  </time>
                </div>
                <h4>{item.title}</h4>
                <p>{item.summary}</p>
                <ul className="milestone-tags">
                  {item.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
