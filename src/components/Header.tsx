import {useState} from 'react';
import {Bookmark, Compass, Menu, X} from 'lucide-react';

export type NavSection =
  | 'explore'
  | 'attractions'
  | 'food-nightlife'
  | 'nature-wildlife'
  | 'events'
  | 'travel-guides';

interface HeaderProps {
  activeNav: NavSection;
  savedCount: number;
  onNavigate: (section: NavSection) => void;
  onOpenSaved: () => void;
}

const NAV_ITEMS: Array<{id: NavSection; label: string}> = [
  {id: 'explore', label: 'Explore'},
  {id: 'attractions', label: 'Attractions'},
  {id: 'food-nightlife', label: 'Food & Nightlife'},
  {id: 'nature-wildlife', label: 'Nature & Wildlife'},
  {id: 'events', label: 'Events'},
  {id: 'travel-guides', label: 'Travel Guides'},
];

export function Header({activeNav, savedCount, onNavigate, onOpenSaved}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (section: NavSection) => {
    setMobileMenuOpen(false);
    onNavigate(section);
  };

  return (
    <header className="sticky top-0 z-30 bg-surface-container-lowest/95 backdrop-blur-sm border-b border-outline-variant">
      <div className="max-w-[1360px] mx-auto px-4 lg:px-6 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Mark */}
        <button
          type="button"
          onClick={() => handleNavClick('explore')}
          className="flex items-center gap-2.5 shrink-0 text-left focus-visible:outline-2 focus-visible:outline-primary rounded"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded bg-primary text-on-primary shrink-0">
            <Compass className="w-5 h-5" aria-hidden="true" />
          </span>
          <span className="font-headline text-lg font-bold tracking-tight text-on-surface whitespace-nowrap shrink-0">
            Nak Vegas
          </span>
        </button>

        {/* Zone 2: Primary Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`px-3 py-2 rounded font-label text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Global Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSaved}
            className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-outline-variant bg-surface-container-lowest text-on-surface font-label text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-primary"
          >
            <Bookmark className="w-4 h-4 text-primary" aria-hidden="true" />
            <span>
              Saved (<span className="tabular-nums">{savedCount}</span>)
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-outline-variant bg-surface-container-lowest px-4 py-3">
          <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`min-h-[44px] px-3 py-2 rounded font-label text-xs font-semibold text-left transition-colors ${
                    isActive
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
