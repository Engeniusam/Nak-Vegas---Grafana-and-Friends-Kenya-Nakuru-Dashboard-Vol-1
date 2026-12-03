import type {NavSection} from './Header';

interface FooterProps {
  onNavigate: (section: NavSection) => void;
}

export function Footer({onNavigate}: FooterProps) {
  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant py-8">
      <div className="max-w-[1360px] mx-auto px-4 lg:px-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-headline text-base font-bold text-on-surface">
            Nak Vegas
          </span>
          <span className="text-outline-variant" aria-hidden="true">
            ·
          </span>
          <span className="font-body text-sm text-on-surface-variant">
            Nakuru City &amp; Rift Valley Discovery Guide
          </span>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5 text-xs font-medium text-on-surface-variant">
          <button
            type="button"
            onClick={() => onNavigate('explore')}
            className="hover:text-on-surface transition-colors"
          >
            Explore
          </button>
          <button
            type="button"
            onClick={() => onNavigate('events')}
            className="hover:text-on-surface transition-colors"
          >
            Events
          </button>
          <button
            type="button"
            onClick={() => onNavigate('travel-guides')}
            className="hover:text-on-surface transition-colors"
          >
            Travel Guides
          </button>
          <span className="font-mono text-on-surface-variant">Nakuru, Kenya</span>
        </nav>
      </div>
    </footer>
  );
}
