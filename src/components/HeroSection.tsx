import type {FormEvent} from 'react';
import {MapPin, Search, X} from 'lucide-react';
import {HERO_IMAGE} from '../data/nakuruData';
import {DestinationImage} from './DestinationImage';

interface HeroSectionProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: () => void;
}

export function HeroSection({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
}: HeroSectionProps) {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <section className="relative bg-inverse-surface overflow-hidden">
      <div className="absolute inset-0">
        <DestinationImage
          src={HERO_IMAGE}
          alt="Flamingos and acacia woodlands along Lake Nakuru National Park at golden hour"
          className="w-full h-full object-cover opacity-80"
          fallbackTitle="Lake Nakuru National Park"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface via-inverse-surface/65 to-inverse-surface/20" />
      </div>

      <div className="relative max-w-[1360px] mx-auto px-4 lg:px-6 py-10 lg:py-14 flex flex-col justify-end min-h-[340px] lg:min-h-[400px] gap-5">
        <div className="max-w-2xl flex flex-col gap-3">
          <div className="inline-flex items-center self-start gap-1.5 px-3 py-1 rounded bg-secondary-container text-on-secondary-container font-label text-xs font-semibold">
            <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Nakuru County · 1,850m Elevation</span>
          </div>

          <h1 className="font-display text-[32px] leading-[38px] lg:text-[48px] lg:leading-[54px] tracking-tight font-bold text-on-primary text-balance">
            Discover Nakuru, the Rift&apos;s Vibrant Heart
          </h1>

          <p className="font-body text-base lg:text-lg text-inverse-on-surface text-pretty max-w-prose">
            From flamingo-lined soda lakes and volcanic craters to historic castles and late-night nyama choma terraces.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          role="search"
          className="flex items-center w-full max-w-2xl bg-surface-container-lowest border border-outline-variant rounded-md p-1.5 shadow-sm"
        >
          <Search className="w-5 h-5 text-on-surface-variant ml-2.5 mr-2 shrink-0" aria-hidden="true" />
          <input
            id="destination-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search Nakuru destinations"
            placeholder="Search Lake Nakuru, Menengai Crater, Lord Egerton, nyama choma..."
            className="flex-1 min-w-0 bg-transparent border-none font-body text-sm text-on-surface placeholder:text-outline focus:outline-none py-2"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search query"
              className="p-2 text-on-surface-variant hover:text-on-surface"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
          <button
            type="submit"
            className="min-h-[40px] inline-flex items-center justify-center px-4 py-2 rounded bg-primary text-on-primary font-label text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-primary-container"
          >
            Search
          </button>
        </form>
      </div>
    </section>
  );
}
