import { Cpu, Server, Smartphone } from 'lucide-react';
import { InlineHelpTip } from './InlineHelpTip';
import type { SiteContent } from '../types/content';

interface TopologySectionProps {
  content: SiteContent;
}

export function TopologySection({ content }: TopologySectionProps) {
  const { metrics, topology } = content;

  return (
    <section id="how" className="section">
      <div className="container">
        <div className="metrics-ribbon reveal-on-scroll">
          {metrics.map((m) => (
            <div key={m.label} className="metric-cell">
              <div className="metric-value">{m.value}</div>
              <div className="metric-label">{m.label}</div>
              <p className="metric-detail">{m.detail}</p>
            </div>
          ))}
        </div>

        <div className="section-header reveal-on-scroll">
          <div className="section-eyebrow">
            <span className="section-index">{topology.index}</span>
            <span>{topology.eyebrow}</span>
          </div>
          <h2 className="section-title">{topology.title}</h2>
          <p className="section-lead">{topology.lead}</p>
        </div>

        <div className="topology-diagram reveal-on-scroll">
          <article className="topo-node topo-node-accent">
            <div className="topo-node-head">
              <span className="topo-icon" aria-hidden="true">
                <Cpu size={20} strokeWidth={1.9} />
              </span>
              <span className="topo-badge">{topology.nodes.workstation.badge}</span>
            </div>
            <h3>{topology.nodes.workstation.title}</h3>
            <p className="topo-subtitle">{topology.nodes.workstation.subtitle}</p>
            <ul className="topo-bullets">
              {topology.nodes.workstation.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </article>

          <div className="topo-connector" aria-hidden="true">
            <span className="topo-conn-top">{topology.linkOutboundTop}</span>
            <div className="topo-line">
              <span className="topo-pulse" />
            </div>
            <span className="topo-conn-bottom">{topology.linkOutboundBottom}</span>
          </div>

          <article className="topo-node">
            <div className="topo-node-head">
              <span className="topo-icon" aria-hidden="true">
                <Server size={20} strokeWidth={1.9} />
              </span>
              <span className="topo-badge">{topology.nodes.gateway.badge}</span>
            </div>
            <h3>{topology.nodes.gateway.title}</h3>
            <p className="topo-subtitle">{topology.nodes.gateway.subtitle}</p>
            <ul className="topo-bullets">
              {topology.nodes.gateway.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </article>

          <div className="topo-connector" aria-hidden="true">
            <span className="topo-conn-top">{topology.linkClientsTop}</span>
            <div className="topo-line topo-line-duplex">
              <span className="topo-pulse topo-pulse-delayed" />
            </div>
            <span className="topo-conn-bottom">{topology.linkClientsBottom}</span>
          </div>

          <article className="topo-node">
            <div className="topo-node-head">
              <span className="topo-icon" aria-hidden="true">
                <Smartphone size={20} strokeWidth={1.9} />
              </span>
              <span className="topo-badge">{topology.nodes.clients.badge}</span>
            </div>
            <h3>{topology.nodes.clients.title}</h3>
            <p className="topo-subtitle">{topology.nodes.clients.subtitle}</p>
            <ul className="topo-bullets">
              {topology.nodes.clients.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </article>
        </div>

        <div className="pillars-grid reveal-on-scroll">
          {topology.pillars.map((pillar) => (
            <div key={pillar.title} className="pillar-card">
              <div className="pillar-title-row">
                <h3>{pillar.title}</h3>
                {pillar.helpTip && <InlineHelpTip tip={pillar.helpTip} />}
              </div>
              <p>{pillar.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
