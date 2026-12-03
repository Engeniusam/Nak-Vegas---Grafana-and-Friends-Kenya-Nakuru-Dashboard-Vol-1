import type {ItineraryRoute} from '../data/nakuruData';

interface ItinerariesSectionProps {
  itineraries: ItineraryRoute[];
  activeRouteId: string | null;
  onSelectRoute: (route: ItineraryRoute) => void;
}

export function ItinerariesSection({
  itineraries,
  activeRouteId,
  onSelectRoute,
}: ItinerariesSectionProps) {
  return (
    <section
      id="itineraries"
      className="bg-surface-container-low border-t border-outline-variant py-10 lg:py-12"
    >
      <div className="max-w-[1360px] mx-auto px-4 lg:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-headline text-[26px] leading-[32px] lg:text-[36px] lg:leading-[42px] font-bold text-on-surface text-balance">
              Recommended Nakuru Itineraries
            </h2>
            <p className="font-body text-sm lg:text-base text-on-surface-variant mt-1">
              Time-tested routes combining wildlife drives, Rift viewpoints, and evening dining.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {itineraries.map((route) => {
            const isSelected = activeRouteId === route.id;
            const isEvening = route.badge.startsWith('EVENING');
            return (
              <article
                key={route.id}
                className={`flex flex-col justify-between bg-surface-container-lowest border rounded-md p-5 gap-4 transition-colors ${
                  isSelected ? 'border-primary ring-1 ring-primary' : 'border-outline-variant'
                }`}
              >
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-2.5 py-1 rounded font-mono text-xs font-medium ${
                        isEvening
                          ? 'bg-secondary-container text-on-secondary-container'
                          : 'bg-surface-variant text-on-surface-variant'
                      }`}
                    >
                      {route.badge}
                    </span>
                    <span className="font-mono text-xs text-primary tabular-nums">
                      {route.stopIds.length} stops
                    </span>
                  </div>

                  <h3 className="font-headline text-2xl leading-[30px] font-semibold text-on-surface">
                    {route.name}
                  </h3>

                  <p className="font-body text-sm leading-5 text-on-surface-variant text-pretty">
                    {route.description}
                  </p>
                </div>

                <footer className="pt-3 border-t border-outline-variant flex items-center justify-between gap-3">
                  <span className="font-label text-xs font-medium text-on-surface-variant">
                    {route.bestFor}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectRoute(route)}
                    className={`min-h-[38px] px-3.5 py-1.5 rounded font-label text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                      isSelected
                        ? 'bg-primary-container text-on-primary'
                        : 'bg-primary text-on-primary hover:bg-primary-container'
                    }`}
                  >
                    {isSelected ? 'Route Active' : 'Explore Route'}
                  </button>
                </footer>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
