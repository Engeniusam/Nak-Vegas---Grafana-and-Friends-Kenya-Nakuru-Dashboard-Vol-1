import {Map as MapIcon, Navigation, Star} from 'lucide-react';
import type {Destination, ItineraryRoute} from '../data/nakuruData';
import {DestinationImage} from './DestinationImage';

interface NakuruMapProps {
  destinations: Destination[];
  allDestinations: Destination[];
  selectedId: string;
  activeRoute: ItineraryRoute | null;
  onSelectPin: (id: string) => void;
  onOpenDetail: (id: string) => void;
  onClearRoute: () => void;
}

export function NakuruMap({
  destinations,
  allDestinations,
  selectedId,
  activeRoute,
  onSelectPin,
  onOpenDetail,
  onClearRoute,
}: NakuruMapProps) {
  const activeDest =
    allDestinations.find((d) => d.id === selectedId) || allDestinations[0];

  const nearby = allDestinations
    .filter((d) => d.id !== activeDest.id)
    .sort(
      (a, b) =>
        Math.abs(a.distanceKm - activeDest.distanceKm) -
        Math.abs(b.distanceKm - activeDest.distanceKm),
    )
    .slice(0, 3);

  const routeStops = activeRoute
    ? activeRoute.stopIds
        .map((id) => allDestinations.find((d) => d.id === id))
        .filter((d): d is Destination => Boolean(d))
    : [];

  return (
    <aside className="flex flex-col gap-4">
      <div className="bg-surface-container-lowest border border-outline-variant rounded-md overflow-hidden">
        <div className="px-4 py-3 border-b border-outline-variant flex items-center justify-between bg-surface-container-low">
          <div className="flex items-center gap-2">
            <MapIcon className="w-4 h-4 text-primary" aria-hidden="true" />
            <h3 className="font-title text-base font-semibold text-on-surface">
              Nakuru Map
            </h3>
          </div>
          <span className="font-mono text-xs text-on-surface-variant tabular-nums">
            {activeDest.coordinatesLabel}
          </span>
        </div>

        {activeRoute && (
          <div className="px-4 py-2 bg-primary/10 border-b border-outline-variant flex items-center justify-between gap-2">
            <div className="text-xs font-medium text-primary truncate">
              Route: {activeRoute.name} ({activeRoute.estimatedDuration})
            </div>
            <button
              type="button"
              onClick={onClearRoute}
              className="text-xs font-semibold text-primary hover:underline shrink-0"
            >
              Reset
            </button>
          </div>
        )}

        {/* Interactive Rift Valley Vector Map */}
        <div className="relative bg-surface-container h-80 overflow-hidden">
          <svg
            viewBox="0 0 500 340"
            className="w-full h-full"
            role="img"
            aria-label="Interactive topographic map of Nakuru attractions"
          >
            <rect width="500" height="340" fill="#ECEFE9" />
            {/* Menengai Crater Rim */}
            <ellipse
              cx="220"
              cy="65"
              rx="68"
              ry="34"
              fill="#DCE5DB"
              stroke="#707971"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <text
              x="220"
              y="46"
              textAnchor="middle"
              fill="#404942"
              fontSize="10"
              fontFamily="Instrument Sans, sans-serif"
              fontWeight="600"
            >
              MENENGAI CALDERA
            </text>

            {/* Lake Nakuru */}
            <path
              d="M165,180 C190,155 245,165 260,200 C275,245 250,295 210,305 C175,310 145,270 155,220 Z"
              fill="#92D5A8"
              opacity="0.55"
              stroke="#1B5E3A"
              strokeWidth="1.5"
            />
            <text
              x="208"
              y="242"
              textAnchor="middle"
              fill="#004526"
              fontSize="11"
              fontFamily="Playfair Display, serif"
              fontWeight="700"
            >
              Lake Nakuru
            </text>

            {/* Lake Elementaita */}
            <path
              d="M390,235 C415,225 450,240 460,275 C465,305 430,320 400,308 C375,295 372,250 390,235 Z"
              fill="#92D5A8"
              opacity="0.55"
              stroke="#1B5E3A"
              strokeWidth="1.5"
            />
            <text
              x="418"
              y="280"
              textAnchor="middle"
              fill="#004526"
              fontSize="10"
              fontFamily="Playfair Display, serif"
              fontWeight="700"
            >
              Elementaita
            </text>

            {/* Nakuru-Nairobi A104 Highway */}
            <path
              d="M25,130 Q150,145 240,140 T485,220"
              fill="none"
              stroke="#C0C9BF"
              strokeWidth="5"
            />
            <path
              d="M25,130 Q150,145 240,140 T485,220"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeDasharray="6 4"
            />

            {/* CBD Hub */}
            <circle cx="235" cy="138" r="14" fill="#FEAA24" opacity="0.35" />
            <text
              x="235"
              y="123"
              textAnchor="middle"
              fill="#191C19"
              fontSize="10"
              fontFamily="Source Code Pro, monospace"
              fontWeight="600"
            >
              NAKURU CBD
            </text>

            {/* Active Itinerary Route Polyline */}
            {routeStops.length > 1 && (
              <polyline
                fill="none"
                stroke="#004526"
                strokeWidth="2.5"
                strokeDasharray="5 4"
                points={routeStops
                  .map((s) => `${(s.mapX / 100) * 500},${(s.mapY / 100) * 340}`)
                  .join(' ')}
              />
            )}
          </svg>

          {/* Interactive Map Pins */}
          <div className="absolute inset-0">
            {destinations.map((d) => {
              const isActive = d.id === activeDest.id;
              const routeIndex = routeStops.findIndex((s) => s.id === d.id);
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => onSelectPin(d.id)}
                  style={{
                    left: `${d.mapX}%`,
                    top: `${d.mapY}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  aria-label={`Select ${d.name} on map`}
                  aria-pressed={isActive}
                  className={`absolute inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-semibold transition-transform duration-150 shadow-sm ${
                    isActive
                      ? 'bg-primary text-on-primary border-surface-container-lowest scale-110 z-20'
                      : 'bg-surface-container-lowest text-on-surface border-outline-variant hover:scale-105 z-10'
                  }`}
                >
                  {routeIndex >= 0 ? (
                    <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-secondary-container text-on-secondary-container font-mono text-[10px] font-bold">
                      {routeIndex + 1}
                    </span>
                  ) : (
                    <Navigation
                      className={`w-3 h-3 ${isActive ? 'text-secondary-container' : 'text-primary'}`}
                      aria-hidden="true"
                    />
                  )}
                  <span className="whitespace-nowrap">{d.name.split(' ')[0]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Pin Inspector */}
        <div className="p-4 border-t border-outline-variant bg-surface-container-lowest">
          <div className="flex items-start gap-3.5">
            <div className="w-20 h-20 rounded overflow-hidden shrink-0 bg-surface-container">
              <DestinationImage
                src={activeDest.image}
                alt={activeDest.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <h4 className="font-headline text-base font-semibold text-on-surface text-balance">
                  {activeDest.name}
                </h4>
                <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-secondary tabular-nums shrink-0">
                  <Star className="w-3 h-3 fill-current" aria-hidden="true" />
                  {activeDest.rating.toFixed(1)}
                </span>
              </div>
              <p className="font-mono text-xs text-on-surface-variant mt-0.5 tabular-nums">
                {activeDest.hours} · {activeDest.distanceLabel}
              </p>
              <p className="font-body text-xs leading-5 text-on-surface-variant mt-1.5 text-pretty">
                {activeDest.tip}
              </p>
              <button
                type="button"
                onClick={() => onOpenDetail(activeDest.id)}
                className="mt-2 font-label text-xs font-semibold text-primary hover:underline"
              >
                Open full destination guide
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Nearby Attractions Quick List */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-title text-base font-semibold text-on-surface">
            Nearby Attractions
          </h3>
          <span className="font-mono text-xs text-on-surface-variant">
            Near {activeDest.name.split(' ')[0]}
          </span>
        </div>
        <ul className="flex flex-col gap-2">
          {nearby.map((n) => (
            <li key={n.id}>
              <button
                type="button"
                onClick={() => onSelectPin(n.id)}
                className="w-full min-h-[48px] flex items-center justify-between gap-2 p-2.5 rounded border border-outline-variant bg-surface-container-low hover:bg-surface-container text-left transition-colors duration-150"
              >
                <div className="min-w-0">
                  <p className="font-label text-xs font-semibold text-on-surface truncate">
                    {n.name}
                  </p>
                  <p className="font-mono text-xs text-on-surface-variant truncate">
                    {n.category}
                  </p>
                </div>
                <span className="font-mono text-xs text-primary tabular-nums shrink-0">
                  {n.distanceLabel}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
