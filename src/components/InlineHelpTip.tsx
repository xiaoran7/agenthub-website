import { useEffect, useId, useRef, useState } from 'react';
import { HelpCircle } from 'lucide-react';
import type { HelpTipContent } from '../types/content';

interface InlineHelpTipProps {
  tip: HelpTipContent;
}

let enhancementsInitialized = false;

function ensureToggletipEnhancements(): void {
  if (enhancementsInitialized || typeof window === 'undefined') return;
  enhancementsInitialized = true;

  if (!('interestForElement' in HTMLButtonElement.prototype)) {
    void import('interestfor');
  }

  // Fallback for browsers that support popover="auto" but not popover="hint"
  if (typeof HTMLElement !== 'undefined' && 'popover' in HTMLElement.prototype) {
    const probe = document.createElement('div');
    probe.popover = 'hint';
    if (probe.popover !== 'hint') {
      document.addEventListener(
        'beforetoggle',
        (event) => {
          const target = event.target;
          const toggleEvent = event as ToggleEvent;
          if (!(target instanceof HTMLElement)) return;
          const isToggletip =
            target.getAttribute('popover') === 'hint' &&
            Boolean(target.id && document.querySelector(`[popovertarget="${CSS.escape(target.id)}"]`));
          if (toggleEvent.newState === 'open' && isToggletip) {
            target.popover = 'auto';
          }
        },
        true
      );
    }
  }
}

export function InlineHelpTip({ tip }: InlineHelpTipProps) {
  const reactId = useId();
  const tipId = `help-tip-${reactId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const popoverRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    ensureToggletipEnhancements();
    const el = popoverRef.current;
    if (!el) return;

    const handleToggle = (event: Event) => {
      const toggleEvent = event as ToggleEvent;
      setExpanded(toggleEvent.newState === 'open');
    };

    el.addEventListener('toggle', handleToggle);
    return () => el.removeEventListener('toggle', handleToggle);
  }, []);

  return (
    <span className="help-tip-wrap">
      <button
        type="button"
        className="help-tip-trigger"
        aria-label={tip.ariaLabel}
        aria-expanded={expanded}
        {...({
          interestfor: tipId,
          popovertarget: tipId,
          popovertargetaction: 'show',
        } as Record<string, string>)}
      >
        <HelpCircle size={13} strokeWidth={2.2} aria-hidden="true" />
      </button>

      <div
        ref={popoverRef}
        id={tipId}
        role="tooltip"
        className="help-tip-popover"
        {...({ popover: 'hint' } as Record<string, string>)}
      >
        <p className="help-tip-title">{tip.title}</p>
        <ul className="help-tip-points">
          {tip.points.map((point) => (
            <li key={point.lead}>
              <strong>{point.lead}</strong> {point.detail}{' '}
              {point.code && <code>{point.code}</code>}
            </li>
          ))}
        </ul>
      </div>
    </span>
  );
}
