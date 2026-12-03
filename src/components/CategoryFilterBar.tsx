import {Flame, Hotel, Landmark, Trees, Utensils} from 'lucide-react';
import type {DestinationCategory} from '../data/nakuruData';

export type CategoryFilterValue = 'all' | DestinationCategory;

interface CategoryFilterBarProps {
  activeCategory: CategoryFilterValue;
  onSelectCategory: (category: CategoryFilterValue) => void;
}

const CATEGORIES: Array<{
  value: CategoryFilterValue;
  label: string;
  icon?: 'trees' | 'landmark' | 'utensils' | 'hotel';
}> = [
  {value: 'all', label: 'All Nakuru'},
  {value: 'Nature & Wildlife', label: 'Nature & Wildlife', icon: 'trees'},
  {value: 'Attractions & Heritage', label: 'Attractions & Heritage', icon: 'landmark'},
  {value: 'Food & Nightlife', label: 'Food & Nightlife', icon: 'utensils'},
  {value: 'Hotels & Stays', label: 'Hotels & Stays', icon: 'hotel'},
];

function CategoryIcon({icon, active}: {icon?: string; active: boolean}) {
  if (!icon) return null;
  const colorClass = active ? 'text-on-primary' : 'text-primary';
  switch (icon) {
    case 'trees':
      return <Trees className={`w-4 h-4 ${colorClass}`} aria-hidden="true" />;
    case 'landmark':
      return (
        <Landmark
          className={`w-4 h-4 ${active ? 'text-on-primary' : 'text-tertiary'}`}
          aria-hidden="true"
        />
      );
    case 'utensils':
      return (
        <Utensils
          className={`w-4 h-4 ${active ? 'text-on-primary' : 'text-secondary'}`}
          aria-hidden="true"
        />
      );
    case 'hotel':
      return <Hotel className={`w-4 h-4 ${colorClass}`} aria-hidden="true" />;
    default:
      return null;
  }
}

export function CategoryFilterBar({
  activeCategory,
  onSelectCategory,
}: CategoryFilterBarProps) {
  return (
    <section className="bg-surface-container-low border-b border-outline-variant">
      <div className="max-w-[1360px] mx-auto px-4 lg:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Filter destinations by category"
          className="flex flex-wrap items-center gap-2"
        >
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.value;
            return (
              <button
                key={cat.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => onSelectCategory(cat.value)}
                className={`min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-label text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'bg-primary text-on-primary'
                    : 'border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container'
                }`}
              >
                <CategoryIcon icon={cat.icon} active={isActive} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        <div className="inline-flex items-center gap-1.5 text-xs font-medium text-on-surface-variant">
          <Flame className="w-3.5 h-3.5 text-secondary shrink-0" aria-hidden="true" />
          <span>Trending: Baboon Cliff Sunset &amp; Menengai Hike</span>
        </div>
      </div>
    </section>
  );
}
