import type { CSSProperties } from 'react';
import type { SiteContent } from '../types/content';

interface ComparisonSectionProps {
  content: SiteContent;
}

export function ComparisonSection({ content }: ComparisonSectionProps) {
  const { comparison } = content;
  const [col0, col1, col2, col3, col4] = comparison.columns;

  const labelVars = {
    '--label-2': JSON.stringify(col1),
    '--label-3': JSON.stringify(col2),
    '--label-4': JSON.stringify(col3),
    '--label-5': JSON.stringify(col4),
  } as CSSProperties;

  return (
    <section id="compare" className="section">
      <div className="container">
        <div className="section-head reveal-on-scroll">
          <div className="section-eyebrow">
            <span className="section-index">{comparison.index}</span>
            <span>{comparison.eyebrow}</span>
          </div>
          <h2 className="section-title">{comparison.title}</h2>
          <p className="section-lead">{comparison.lead}</p>
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-labelledby="compare-table-caption"
          className="compare-table-wrapper reveal-on-scroll"
        >
          <table className="compare-table" style={labelVars}>
            <caption id="compare-table-caption" className="sr-only">
              {comparison.caption}
            </caption>
            <thead>
              <tr>
                <th scope="col">{col0}</th>
                <th scope="col" className="compare-col-highlight">
                  {col1}
                </th>
                <th scope="col">{col2}</th>
                <th scope="col">{col3}</th>
                <th scope="col">{col4}</th>
              </tr>
            </thead>
            <tbody>
              {comparison.rows.map((row) => (
                <tr key={row.feature}>
                  <th scope="row">{row.feature}</th>
                  <td className="compare-col-highlight">{row.agenthub}</td>
                  <td>{row.claudeRemote}</td>
                  <td>{row.ossRelays}</td>
                  <td>{row.tmuxSsh}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="compare-footnote reveal-on-scroll">{comparison.footnote}</p>
      </div>
    </section>
  );
}
