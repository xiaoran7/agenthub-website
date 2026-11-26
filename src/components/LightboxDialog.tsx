import { useCallback, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ShowcaseImage } from '../types/content';

interface LightboxDialogProps {
  images: ShowcaseImage[];
  activeIndex: number | null;
  onSelectIndex: (nextIndex: number) => void;
  onClose: () => void;
  closeLabel: string;
  prevLabel: string;
  nextLabel: string;
}

let cachedSupportsDisplayTransition: boolean | undefined;

function canTransitionDisplay(): boolean {
  if (cachedSupportsDisplayTransition !== undefined) return cachedSupportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  cachedSupportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return cachedSupportsDisplayTransition;
}

function supportsTopLayerExit(): boolean {
  return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
}

export function LightboxDialog({
  images,
  activeIndex,
  onSelectIndex,
  onClose,
  closeLabel,
  prevLabel,
  nextLabel,
}: LightboxDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const current = activeIndex !== null ? images[activeIndex] ?? null : null;

  const closeWithAnimation = useCallback(async () => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open) {
      onClose();
      return;
    }

    if (!supportsTopLayerExit()) {
      dialog.setAttribute('data-closing', '');
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((resolve) => window.setTimeout(resolve, 1500)),
        ]);
      }
      if (!dialog.hasAttribute('data-closing')) return;
      dialog.removeAttribute('data-closing');
    }

    dialog.close();
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null) {
      dialog.removeAttribute('data-closing');
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleCancel = (event: Event) => {
      event.preventDefault();
      void closeWithAnimation();
    };

    const handleClose = () => {
      onClose();
    };

    const handleBackdropFallbackClick = (event: MouseEvent) => {
      if ('closedBy' in HTMLDialogElement.prototype) return;
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) {
        void closeWithAnimation();
      }
    };

    dialog.addEventListener('cancel', handleCancel);
    dialog.addEventListener('close', handleClose);
    dialog.addEventListener('click', handleBackdropFallbackClick);
    return () => {
      dialog.removeEventListener('cancel', handleCancel);
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('click', handleBackdropFallbackClick);
    };
  }, [closeWithAnimation, onClose]);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        onSelectIndex((activeIndex - 1 + images.length) % images.length);
      } else if (event.key === 'ArrowRight') {
        onSelectIndex((activeIndex + 1) % images.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, images.length, onSelectIndex]);

  return (
    <dialog
      ref={dialogRef}
      className="lightbox-dialog"
      aria-labelledby="lightbox-caption-title"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {current && (
        <div className="lightbox-inner">
          <div className="lightbox-head">
            <div className="lightbox-title-wrap">
              <span className="capture-tag">{current.tag}</span>
              <h3 id="lightbox-caption-title" className="lightbox-title">
                {current.caption}
              </h3>
            </div>
            <div className="lightbox-controls">
              <button
                type="button"
                className="icon-btn"
                aria-label={prevLabel}
                onClick={() =>
                  onSelectIndex(((activeIndex ?? 0) - 1 + images.length) % images.length)
                }
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="icon-btn"
                aria-label={nextLabel}
                onClick={() => onSelectIndex(((activeIndex ?? 0) + 1) % images.length)}
              >
                <ChevronRight size={18} />
              </button>
              <button
                type="button"
                className="icon-btn"
                aria-label={closeLabel}
                onClick={() => void closeWithAnimation()}
              >
                <X size={18} />
              </button>
            </div>
          </div>

          <div className="lightbox-stage">
            <img
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
            />
          </div>
        </div>
      )}
    </dialog>
  );
}
