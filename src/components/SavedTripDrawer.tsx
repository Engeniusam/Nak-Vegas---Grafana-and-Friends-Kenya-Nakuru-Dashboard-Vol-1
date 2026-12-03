import {useEffect, useState} from 'react';
import {Check, Copy, MapPin, Trash2, X} from 'lucide-react';
import type {Destination} from '../data/nakuruData';
import {DestinationImage} from './DestinationImage';

interface SavedTripDrawerProps {
  isOpen: boolean;
  savedDestinations: Destination[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onOpenDetail: (id: string) => void;
}

export function SavedTripDrawer({
  isOpen,
  savedDestinations,
  onClose,
  onRemove,
  onOpenDetail,
}: SavedTripDrawerProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopySummary = async () => {
    const lines = [
      'Nak Vegas — My Nakuru Trip Plan',
      ...savedDestinations.map(
        (d, idx) => `${idx + 1}. ${d.name} (${d.hours} · ${d.distanceLabel})`,
      ),
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[1px] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Saved Nakuru trip plan"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside className="w-full max-w-md bg-surface-container-lowest border-l border-outline-variant h-full flex flex-col">
        <div className="px-5 py-4 border-b border-outline-variant flex items-center justify-between">
          <div>
            <h2 className="font-headline text-xl font-bold text-on-surface">
              Saved Trip Plan
            </h2>
            <p className="font-mono text-xs text-on-surface-variant mt-0.5 tabular-nums">
              {savedDestinations.length}{' '}
              {savedDestinations.length === 1 ? 'destination' : 'destinations'} bookmarked
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved trip plan"
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded border border-outline-variant hover:bg-surface-container"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-3">
          {savedDestinations.length === 0 ? (
            <div className="p-6 rounded border border-outline-variant bg-surface-container-low text-center">
              <MapPin className="w-6 h-6 text-primary mx-auto mb-2" aria-hidden="true" />
              <p className="font-headline text-base font-semibold text-on-surface">
                Your trip plan is empty
              </p>
              <p className="font-body text-xs text-on-surface-variant mt-1">
                Tap the bookmark icon on any Nakuru destination to add stops to your itinerary.
              </p>
            </div>
          ) : (
            savedDestinations.map((dest) => (
              <div
                key={dest.id}
                className="flex items-center gap-3 p-3 rounded border border-outline-variant bg-surface-container-low"
              >
                <div className="w-16 h-16 rounded overflow-hidden shrink-0 bg-surface-container">
                  <DestinationImage
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenDetail(dest.id);
                    }}
                    className="font-headline text-sm font-semibold text-on-surface hover:text-primary text-left truncate block w-full"
                  >
                    {dest.name}
                  </button>
                  <p className="font-mono text-xs text-on-surface-variant mt-0.5 tabular-nums truncate">
                    {dest.hours} · {dest.distanceLabel}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onRemove(dest.id)}
                  aria-label={`Remove ${dest.name}`}
                  className="inline-flex items-center justify-center min-w-[36px] min-h-[36px] rounded text-on-surface-variant hover:text-error hover:bg-error-container/40 transition-colors"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ))
          )}
        </div>

        {savedDestinations.length > 0 && (
          <div className="p-5 border-t border-outline-variant bg-surface-container-low">
            <button
              type="button"
              onClick={handleCopySummary}
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-primary text-on-primary font-label text-xs font-semibold hover:bg-primary-container transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Itinerary Copied to Clipboard</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Copy Trip Summary</span>
                </>
              )}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
