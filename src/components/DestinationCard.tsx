import {Bookmark, MapPin, Star, ArrowUpRight} from 'lucide-react';
import type {Destination} from '../data/nakuruData';
import {DestinationImage} from './DestinationImage';

interface DestinationCardProps {
  destination: Destination;
  isSelectedOnMap: boolean;
  isSaved: boolean;
  onOpenDetail: (id: string) => void;
  onFocusOnMap: (id: string) => void;
  onToggleSave: (id: string) => void;
}

export function DestinationCard({
  destination,
  isSelectedOnMap,
  isSaved,
  onOpenDetail,
  onFocusOnMap,
  onToggleSave,
}: DestinationCardProps) {
  return (
    <article
      className={`flex flex-col justify-between h-full bg-surface-container-lowest border rounded-md overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 ${
        isSelectedOnMap ? 'border-primary ring-1 ring-primary' : 'border-outline-variant'
      }`}
    >
      <div>
        <button
          type="button"
          onClick={() => onOpenDetail(destination.id)}
          className="relative block w-full aspect-video bg-surface-container overflow-hidden text-left group focus-visible:outline-2 focus-visible:outline-primary"
        >
          <DestinationImage
            src={destination.image}
            alt={destination.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-surface-container-lowest/95 text-on-surface font-label text-xs font-medium border border-outline-variant">
            {destination.category}
          </span>
          <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-mono text-xs font-medium tabular-nums">
            <Star className="w-3 h-3 fill-current" aria-hidden="true" />
            {destination.rating.toFixed(1)}
          </span>
        </button>

        <div className="p-4 pb-2">
          <button
            type="button"
            onClick={() => onOpenDetail(destination.id)}
            className="text-left group focus-visible:outline-2 focus-visible:outline-primary rounded"
          >
            <h3 className="font-headline text-xl leading-6 font-semibold text-on-surface group-hover:text-primary transition-colors">
              {destination.name}
            </h3>
          </button>
          <p className="font-mono text-xs text-on-surface-variant mt-1 tabular-nums">
            {destination.hours} · {destination.distanceLabel}
          </p>
        </div>

        <div className="px-4 pb-4">
          <p className="font-body text-sm leading-5 text-on-surface-variant text-pretty">
            {destination.description}
          </p>
        </div>
      </div>

      <footer className="px-4 py-3 border-t border-outline-variant bg-surface-container-low flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onOpenDetail(destination.id)}
          className="min-h-[36px] inline-flex items-center gap-1 font-label text-xs font-semibold text-primary hover:underline whitespace-nowrap shrink-0"
        >
          <span>Explore Guide</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onFocusOnMap(destination.id)}
            className={`min-h-[36px] inline-flex items-center gap-1 px-2.5 py-1 rounded border font-label text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              isSelectedOnMap
                ? 'border-primary bg-primary/10 text-primary'
                : 'border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container'
            }`}
          >
            <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
            <span>On Map</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleSave(destination.id)}
            aria-label={
              isSaved
                ? `Remove ${destination.name} from saved plan`
                : `Save ${destination.name} to trip plan`
            }
            aria-pressed={isSaved}
            className={`inline-flex items-center justify-center min-w-[36px] min-h-[36px] rounded border transition-colors ${
              isSaved
                ? 'bg-primary text-on-primary border-primary'
                : 'bg-surface-container-lowest text-on-surface-variant border-outline-variant hover:bg-surface-container'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} aria-hidden="true" />
          </button>
        </div>
      </footer>
    </article>
  );
}
