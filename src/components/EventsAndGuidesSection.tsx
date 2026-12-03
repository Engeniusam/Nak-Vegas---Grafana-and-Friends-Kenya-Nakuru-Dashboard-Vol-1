import {useState} from 'react';
import {Calendar, MapPin, BookOpen} from 'lucide-react';
import type {NakuruEvent, TravelGuide} from '../data/nakuruData';

interface EventsAndGuidesSectionProps {
  events: NakuruEvent[];
  guides: TravelGuide[];
}

export function EventsAndGuidesSection({events, guides}: EventsAndGuidesSectionProps) {
  const [eventFilter, setEventFilter] = useState<'all' | NakuruEvent['category']>('all');

  const filteredEvents =
    eventFilter === 'all'
      ? events
      : events.filter((evt) => evt.category === eventFilter);

  return (
    <>
      {/* Events Section */}
      <section
        id="events"
        className="bg-surface border-t border-outline-variant py-10 lg:py-12"
      >
        <div className="max-w-[1360px] mx-auto px-4 lg:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="font-headline text-[26px] leading-[32px] lg:text-[36px] lg:leading-[42px] font-bold text-on-surface text-balance">
                Events &amp; Seasonal Highlights
              </h2>
              <p className="font-body text-sm lg:text-base text-on-surface-variant mt-1">
                Sports weekends, dawn birding walks, and Nak Vegas live music nights.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter Nakuru events"
              className="flex flex-wrap items-center gap-1.5"
            >
              {(['all', 'Sports', 'Nature', 'Music & Food', 'Culture'] as const).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={eventFilter === cat}
                    onClick={() => setEventFilter(cat)}
                    className={`min-h-[36px] px-3 py-1.5 rounded-full font-label text-xs font-semibold transition-colors ${
                      eventFilter === cat
                        ? 'bg-primary text-on-primary'
                        : 'border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container'
                    }`}
                  >
                    {cat === 'all' ? 'All Events' : cat}
                  </button>
                ),
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredEvents.map((evt) => (
              <article
                key={evt.id}
                className="bg-surface-container-lowest border border-outline-variant rounded-md p-5 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-on-surface-variant mb-2">
                    <span className="font-mono font-medium text-primary">{evt.category}</span>
                    <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      {evt.dateLabel}
                    </span>
                  </div>
                  <h3 className="font-headline text-xl font-semibold text-on-surface">
                    {evt.title}
                  </h3>
                  <p className="font-body text-sm text-on-surface-variant mt-2 text-pretty">
                    {evt.summary}
                  </p>
                </div>
                <div className="pt-3 border-t border-outline-variant flex items-center gap-1.5 text-xs font-medium text-on-surface-variant">
                  <MapPin className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                  <span>{evt.venue}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Travel Guides Section */}
      <section
        id="travel-guides"
        className="bg-surface-container-low border-t border-outline-variant py-10 lg:py-12"
      >
        <div className="max-w-[1360px] mx-auto px-4 lg:px-6">
          <div className="mb-6">
            <h2 className="font-headline text-[26px] leading-[32px] lg:text-[36px] lg:leading-[42px] font-bold text-on-surface text-balance">
              Nakuru Travel Guides &amp; Essentials
            </h2>
            <p className="font-body text-sm lg:text-base text-on-surface-variant mt-1">
              Practical advice for navigating the Rift Valley, park gates, and highland weather.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {guides.map((guide, index) => (
              <article
                key={guide.id}
                className="bg-surface-container-lowest border border-outline-variant rounded-md p-5 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between text-xs font-mono text-primary">
                  <span>0{index + 1}.</span>
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-headline text-xl font-semibold text-on-surface">
                    {guide.title}
                  </h3>
                  <p className="font-mono text-xs text-on-surface-variant mt-1">
                    {guide.subtitle}
                  </p>
                </div>
                <ul className="flex flex-col gap-2.5 pt-2 border-t border-outline-variant text-sm text-on-surface-variant">
                  {guide.points.map((pt, idx) => (
                    <li key={idx} className="leading-5 text-pretty">
                      {pt}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
