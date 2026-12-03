import {useEffect, useMemo, useRef, useState} from 'react';
import {MapPin} from 'lucide-react';
import {
  DESTINATIONS,
  ITINERARIES,
  NAKURU_EVENTS,
  TRAVEL_GUIDES,
  type Destination,
  type ItineraryRoute,
  type VisitorReview,
} from './data/nakuruData';
import {initFaroTelemetry, trackEvent, trackPageView} from './lib/faro';
import {Header, type NavSection} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {
  CategoryFilterBar,
  type CategoryFilterValue,
} from './components/CategoryFilterBar';
import {DestinationCard} from './components/DestinationCard';
import {NakuruMap} from './components/NakuruMap';
import {ItinerariesSection} from './components/ItinerariesSection';
import {EventsAndGuidesSection} from './components/EventsAndGuidesSection';
import {DestinationDetailModal} from './components/DestinationDetailModal';
import {SavedTripDrawer} from './components/SavedTripDrawer';
import {Footer} from './components/Footer';

type SortMode = 'featured' | 'rating' | 'distance';

const SAVED_STORAGE_KEY = 'nak_vegas_saved_ids';
const REVIEWS_STORAGE_KEY = 'nak_vegas_custom_reviews';

function loadInitialSavedIds(): string[] {
  try {
    const raw = localStorage.getItem(SAVED_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Fallback to defaults if storage unavailable
  }
  return DESTINATIONS.filter((d) => d.defaultSaved).map((d) => d.id);
}

function loadCustomReviews(): Record<string, VisitorReview[]> {
  try {
    const raw = localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') return parsed;
    }
  } catch {
    // Fallback to empty custom reviews
  }
  return {};
}

export default function App() {
  const [activeNav, setActiveNav] = useState<NavSection>('explore');
  const [activeCategory, setActiveCategory] = useState<CategoryFilterValue>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortMode, setSortMode] = useState<SortMode>('featured');
  const [selectedMapId, setSelectedMapId] = useState<string>(DESTINATIONS[0].id);
  const [detailId, setDetailId] = useState<string | null>(null);
  const [activeRoute, setActiveRoute] = useState<ItineraryRoute | null>(null);
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);
  const [savedIds, setSavedIds] = useState<string[]>(loadInitialSavedIds);
  const [customReviews, setCustomReviews] =
    useState<Record<string, VisitorReview[]>>(loadCustomReviews);

  const discoveryRef = useRef<HTMLElement | null>(null);
  const mapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    initFaroTelemetry();
    trackPageView('explore');

    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#destination/')) {
        const id = hash.replace('#destination/', '');
        if (DESTINATIONS.some((d) => d.id === id)) {
          setDetailId(id);
        }
      } else {
        setDetailId(null);
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(customReviews));
    } catch {
      // Ignore storage quota errors
    }
  }, [customReviews]);

  const filteredDestinations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = DESTINATIONS.filter((d) => {
      if (activeRoute && !activeRoute.stopIds.includes(d.id)) {
        return false;
      }
      const matchesCat =
        activeCategory === 'all' || d.category === activeCategory;
      const matchesQuery =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        d.tip.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    if (sortMode === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    } else if (sortMode === 'distance') {
      list = [...list].sort((a, b) => a.distanceKm - b.distanceKm);
    }
    return list;
  }, [activeCategory, searchQuery, sortMode, activeRoute]);

  const savedDestinations = useMemo(
    () => DESTINATIONS.filter((d) => savedIds.includes(d.id)),
    [savedIds],
  );

  const activeDetailDestination: Destination | null = useMemo(
    () => DESTINATIONS.find((d) => d.id === detailId) || null,
    [detailId],
  );

  const handleNavigate = (section: NavSection) => {
    setActiveNav(section);
    trackEvent('nav_click', {section});

    if (section === 'explore') {
      setActiveCategory('all');
      setActiveRoute(null);
      window.scrollTo({top: 0, behavior: 'smooth'});
      return;
    }

    if (section === 'attractions') {
      setActiveCategory('Attractions & Heritage');
      setActiveRoute(null);
      discoveryRef.current?.scrollIntoView({behavior: 'smooth'});
      return;
    }

    if (section === 'food-nightlife') {
      setActiveCategory('Food & Nightlife');
      setActiveRoute(null);
      discoveryRef.current?.scrollIntoView({behavior: 'smooth'});
      return;
    }

    if (section === 'nature-wildlife') {
      setActiveCategory('Nature & Wildlife');
      setActiveRoute(null);
      discoveryRef.current?.scrollIntoView({behavior: 'smooth'});
      return;
    }

    const targetEl = document.getElementById(section);
    targetEl?.scrollIntoView({behavior: 'smooth'});
  };

  const handleSelectCategory = (category: CategoryFilterValue) => {
    setActiveCategory(category);
    setActiveRoute(null);
    trackEvent('filter_change', {category});
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    if (activeRoute) setActiveRoute(null);
  };

  const handleSearchSubmit = () => {
    trackEvent('search_submit', {query_length: searchQuery.trim().length});
    discoveryRef.current?.scrollIntoView({behavior: 'smooth'});
  };

  const handleFocusOnMap = (id: string) => {
    setSelectedMapId(id);
    trackEvent('map_pin_click', {destination_id: id});
    if (window.innerWidth < 1024) {
      mapRef.current?.scrollIntoView({behavior: 'smooth'});
    }
  };

  const handleOpenDetail = (id: string) => {
    setDetailId(id);
    setSelectedMapId(id);
    window.history.replaceState(null, '', `#destination/${id}`);
    trackEvent('destination_detail_open', {destination_id: id});
  };

  const handleCloseDetail = () => {
    setDetailId(null);
    if (window.location.hash.startsWith('#destination/')) {
      window.history.replaceState(null, '', '#explore');
    }
  };

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      trackEvent('itinerary_toggle', {destination_id: id, saved: !exists});
      return next;
    });
  };

  const handleSelectRoute = (route: ItineraryRoute) => {
    setActiveRoute(route);
    setActiveCategory('all');
    setSearchQuery('');
    setSelectedMapId(route.stopIds[0]);
    trackEvent('itinerary_explore', {itinerary_id: route.id});
    discoveryRef.current?.scrollIntoView({behavior: 'smooth'});
  };

  const handleAddReview = (
    destinationId: string,
    review: Omit<VisitorReview, 'id' | 'date'>,
  ) => {
    const newReview: VisitorReview = {
      ...review,
      id: `rev-user-${Date.now()}`,
      date: new Date().toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
      }),
    };
    setCustomReviews((prev) => ({
      ...prev,
      [destinationId]: [newReview, ...(prev[destinationId] || [])],
    }));
    trackEvent('review_submitted', {
      destination_id: destinationId,
      rating: review.rating,
    });
  };

  const activeReviews = activeDetailDestination
    ? [
        ...(customReviews[activeDetailDestination.id] || []),
        ...activeDetailDestination.reviews,
      ]
    : [];

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header
        activeNav={activeNav}
        savedCount={savedIds.length}
        onNavigate={handleNavigate}
        onOpenSaved={() => {
          trackEvent('open_saved_itinerary', {count: savedIds.length});
          setSavedDrawerOpen(true);
        }}
      />

      <main className="flex-1">
        <HeroSection
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          onSearchSubmit={handleSearchSubmit}
        />

        <CategoryFilterBar
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
        />

        {/* Discovery Grid + Sticky Interactive Map */}
        <section
          ref={discoveryRef}
          id="discover"
          className="max-w-[1360px] mx-auto px-4 lg:px-6 py-8 lg:py-10"
        >
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="font-headline text-[26px] leading-[32px] lg:text-[36px] lg:leading-[42px] font-bold text-on-surface">
                {activeRoute ? activeRoute.name : 'Curated Nakuru Destinations'}
              </h2>
              <p className="font-body text-sm text-on-surface-variant mt-1">
                Showing <span className="tabular-nums">{filteredDestinations.length}</span>{' '}
                {filteredDestinations.length === 1 ? 'destination' : 'destinations'} in Nakuru
                {activeCategory !== 'all' ? ` · ${activeCategory}` : ''}
                {activeRoute ? ` · ${activeRoute.estimatedDuration} route` : ''}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => mapRef.current?.scrollIntoView({behavior: 'smooth'})}
                className="lg:hidden min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-outline-variant bg-surface-container-lowest text-xs font-semibold text-on-surface"
              >
                <MapPin className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                <span>Jump to Map</span>
              </button>

              <div className="flex items-center gap-2">
                <label
                  htmlFor="sort-select"
                  className="font-label text-xs font-semibold text-on-surface-variant"
                >
                  Sort by
                </label>
                <select
                  id="sort-select"
                  value={sortMode}
                  onChange={(e) => {
                    const nextSort = e.target.value as SortMode;
                    setSortMode(nextSort);
                    trackEvent('sort_change', {sort: nextSort});
                  }}
                  className="min-h-[38px] rounded border border-outline-variant bg-surface-container-lowest px-3 py-1.5 font-label text-xs font-semibold text-on-surface focus:border-primary focus:outline-none"
                >
                  <option value="featured">Trending &amp; Popular</option>
                  <option value="rating">Highest Rated</option>
                  <option value="distance">Nearest to CBD</option>
                </select>
              </div>
            </div>
          </div>

          {/* 12-Column Split: 7 Cols Cards + 5 Cols Sticky Map */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {filteredDestinations.length === 0 ? (
                <div className="md:col-span-2 bg-surface-container-low border border-outline-variant rounded-md p-8 text-center">
                  <p className="font-headline text-xl font-semibold text-on-surface">
                    No Nakuru spots match &ldquo;{searchQuery}&rdquo;
                  </p>
                  <p className="font-body text-sm text-on-surface-variant mt-1">
                    Try clearing your search or switching back to All Nakuru.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setActiveCategory('all');
                      setActiveRoute(null);
                    }}
                    className="mt-4 min-h-[40px] px-4 py-2 rounded bg-primary text-on-primary font-label text-xs font-semibold hover:bg-primary-container transition-colors"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                filteredDestinations.map((dest) => (
                  <DestinationCard
                    key={dest.id}
                    destination={dest}
                    isSelectedOnMap={dest.id === selectedMapId}
                    isSaved={savedIds.includes(dest.id)}
                    onOpenDetail={handleOpenDetail}
                    onFocusOnMap={handleFocusOnMap}
                    onToggleSave={handleToggleSave}
                  />
                ))
              )}
            </div>

            <div ref={mapRef} className="lg:col-span-5 lg:sticky lg:top-20">
              <NakuruMap
                destinations={
                  filteredDestinations.length > 0 ? filteredDestinations : DESTINATIONS
                }
                allDestinations={DESTINATIONS}
                selectedId={selectedMapId}
                activeRoute={activeRoute}
                onSelectPin={(id) => {
                  setSelectedMapId(id);
                  trackEvent('map_pin_click', {destination_id: id});
                }}
                onOpenDetail={handleOpenDetail}
                onClearRoute={() => setActiveRoute(null)}
              />
            </div>
          </div>
        </section>

        <ItinerariesSection
          itineraries={ITINERARIES}
          activeRouteId={activeRoute?.id || null}
          onSelectRoute={handleSelectRoute}
        />

        <EventsAndGuidesSection events={NAKURU_EVENTS} guides={TRAVEL_GUIDES} />
      </main>

      <Footer onNavigate={handleNavigate} />

      <DestinationDetailModal
        destination={activeDetailDestination}
        allDestinations={DESTINATIONS}
        reviews={activeReviews}
        isSaved={
          activeDetailDestination
            ? savedIds.includes(activeDetailDestination.id)
            : false
        }
        onClose={handleCloseDetail}
        onToggleSave={handleToggleSave}
        onFocusOnMap={handleFocusOnMap}
        onSelectDestination={handleOpenDetail}
        onAddReview={handleAddReview}
      />

      <SavedTripDrawer
        isOpen={savedDrawerOpen}
        savedDestinations={savedDestinations}
        onClose={() => setSavedDrawerOpen(false)}
        onRemove={handleToggleSave}
        onOpenDetail={handleOpenDetail}
      />
    </div>
  );
}
