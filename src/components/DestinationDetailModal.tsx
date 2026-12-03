import {useEffect, useState, type FormEvent} from 'react';
import {motion, AnimatePresence} from 'motion/react';
import {
  Bookmark,
  Check,
  Clock,
  Lightbulb,
  MapPin,
  Star,
  Ticket,
  X,
} from 'lucide-react';
import type {Destination, VisitorReview} from '../data/nakuruData';
import {DestinationImage} from './DestinationImage';

interface DestinationDetailModalProps {
  destination: Destination | null;
  allDestinations: Destination[];
  reviews: VisitorReview[];
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (id: string) => void;
  onFocusOnMap: (id: string) => void;
  onSelectDestination: (id: string) => void;
  onAddReview: (
    destinationId: string,
    review: Omit<VisitorReview, 'id' | 'date'>,
  ) => void;
}

export function DestinationDetailModal({
  destination,
  allDestinations,
  reviews,
  isSaved,
  onClose,
  onToggleSave,
  onFocusOnMap,
  onSelectDestination,
  onAddReview,
}: DestinationDetailModalProps) {
  const [author, setAuthor] = useState('');
  const [origin, setOrigin] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!destination) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [destination, onClose]);

  useEffect(() => {
    setSubmitted(false);
    setComment('');
  }, [destination?.id]);

  if (!destination) return null;

  const nearby = allDestinations
    .filter((d) => d.id !== destination.id)
    .sort(
      (a, b) =>
        Math.abs(a.distanceKm - destination.distanceKm) -
        Math.abs(b.distanceKm - destination.distanceKm),
    )
    .slice(0, 3);

  const avgRating =
    reviews.length > 0
      ? (
          (destination.rating * destination.reviewCount +
            reviews.reduce((sum, r) => sum + r.rating, 0)) /
          (destination.reviewCount + reviews.length)
        ).toFixed(1)
      : destination.rating.toFixed(1);

  const handleSubmitReview = (e: FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !comment.trim()) return;
    onAddReview(destination.id, {
      author: author.trim(),
      origin: origin.trim() || 'Visitor',
      rating,
      comment: comment.trim(),
    });
    setAuthor('');
    setOrigin('');
    setRating(5);
    setComment('');
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px] flex items-end md:items-center justify-center md:p-6 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-modal-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <motion.div
          initial={{opacity: 0, y: 20}}
          animate={{opacity: 1, y: 0}}
          exit={{opacity: 0, y: 12}}
          transition={{duration: 0.2, ease: [0.2, 0, 0, 1]}}
          className="bg-surface-container-lowest border border-outline-variant rounded-t-2xl md:rounded-lg max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-xl"
        >
          {/* Header Banner */}
          <div className="relative h-56 sm:h-72 bg-surface-container">
            <DestinationImage
              src={destination.image}
              alt={destination.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close destination details"
              className="absolute top-3 right-3 inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full bg-surface-container-lowest/95 text-on-surface border border-outline-variant hover:bg-surface-container"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div className="p-5 sm:p-7 flex flex-col gap-6">
            {/* Title & Quick Stats */}
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <span className="font-label text-xs font-semibold text-primary">
                  {destination.category}
                </span>
                <h2
                  id="detail-modal-title"
                  className="font-headline text-2xl sm:text-3xl font-bold text-on-surface mt-0.5 text-balance"
                >
                  {destination.name}
                </h2>
                <p className="font-mono text-xs text-on-surface-variant mt-1.5 tabular-nums">
                  {destination.hours} · {destination.distanceLabel} ·{' '}
                  {destination.coordinatesLabel}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-secondary-container text-on-secondary-container font-mono text-sm font-semibold tabular-nums">
                  <Star className="w-4 h-4 fill-current" aria-hidden="true" />
                  <span>{avgRating}</span>
                  <span className="text-xs font-normal opacity-80">
                    ({destination.reviewCount + reviews.length})
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onToggleSave(destination.id)}
                className={`min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded font-label text-xs font-semibold transition-colors ${
                  isSaved
                    ? 'bg-primary text-on-primary'
                    : 'border border-outline-variant bg-surface-container-low text-on-surface hover:bg-surface-container'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} aria-hidden="true" />
                <span>{isSaved ? 'Saved in Trip Plan' : 'Save to Trip Plan'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onFocusOnMap(destination.id);
                  onClose();
                }}
                className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded border border-outline-variant bg-surface-container-lowest text-on-surface font-label text-xs font-semibold hover:bg-surface-container"
              >
                <MapPin className="w-4 h-4 text-primary" aria-hidden="true" />
                <span>View on Nakuru Map</span>
              </button>
            </div>

            {/* Key Facts Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded bg-surface-container-low border border-outline-variant">
              <div className="flex items-start gap-2.5">
                <Ticket className="w-4 h-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-label text-xs font-semibold text-on-surface">Entry / Budget</p>
                  <p className="font-body text-xs text-on-surface-variant mt-0.5">
                    {destination.entryFee}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-label text-xs font-semibold text-on-surface">
                    Recommended Window
                  </p>
                  <p className="font-body text-xs text-on-surface-variant mt-0.5">
                    {destination.bestTime}
                  </p>
                </div>
              </div>
            </div>

            {/* Overview */}
            <div>
              <h3 className="font-title text-base font-semibold text-on-surface mb-2">
                About this destination
              </h3>
              <p className="font-body text-sm leading-6 text-on-surface-variant text-pretty">
                {destination.longDescription}
              </p>
            </div>

            {/* Highlights & Amenities */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <h4 className="font-title text-sm font-semibold text-on-surface mb-2">
                  Key Highlights
                </h4>
                <ul className="flex flex-col gap-1.5 text-sm text-on-surface-variant">
                  {destination.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-title text-sm font-semibold text-on-surface mb-2">
                  Visitor Amenities
                </h4>
                <p className="font-body text-sm text-on-surface-variant leading-6">
                  {destination.amenities.join(' · ')}
                </p>
              </div>
            </div>

            {/* Insider Tip */}
            <div className="bg-surface-container-low border border-outline-variant rounded p-4">
              <div className="flex items-center gap-2 text-primary font-label text-xs font-semibold mb-1">
                <Lightbulb className="w-4 h-4" aria-hidden="true" />
                <span>Insider Visitor Tip</span>
              </div>
              <p className="font-body text-sm text-on-surface">{destination.tip}</p>
            </div>

            {/* Visitor Recommendations & Add Review */}
            <div className="border-t border-outline-variant pt-5">
              <h3 className="font-title text-base font-semibold text-on-surface mb-3">
                Visitor Recommendations
              </h3>

              <div className="flex flex-col gap-3 mb-5">
                {reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="p-3.5 rounded border border-outline-variant bg-surface-container-low"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs mb-1">
                      <span className="font-semibold text-on-surface">
                        {rev.author} · <span className="font-normal text-on-surface-variant">{rev.origin}</span>
                      </span>
                      <span className="font-mono text-secondary tabular-nums">
                        ★ {rev.rating.toFixed(1)} · {rev.date}
                      </span>
                    </div>
                    <p className="font-body text-sm text-on-surface-variant">{rev.comment}</p>
                  </div>
                ))}
              </div>

              <form
                onSubmit={handleSubmitReview}
                className="p-4 rounded border border-outline-variant bg-surface-container-lowest flex flex-col gap-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-label text-xs font-semibold text-on-surface">
                    Share a tip or rating
                  </h4>
                  <div className="flex items-center gap-1" role="group" aria-label="Select star rating">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        aria-label={`Rate ${star} stars`}
                        className="p-1"
                      >
                        <Star
                          className={`w-4 h-4 ${
                            star <= rating
                              ? 'text-secondary-container fill-secondary-container'
                              : 'text-outline-variant'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    required
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="Your name"
                    className="px-3 py-2 rounded border border-outline-variant bg-surface-container-low text-sm text-on-surface focus:border-primary focus:outline-none"
                  />
                  <input
                    type="text"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    placeholder="City (e.g. Nairobi, Nakuru)"
                    className="px-3 py-2 rounded border border-outline-variant bg-surface-container-low text-sm text-on-surface focus:border-primary focus:outline-none"
                  />
                </div>

                <textarea
                  required
                  rows={2}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share gate tips, best viewing times, or dining favorites..."
                  className="px-3 py-2 rounded border border-outline-variant bg-surface-container-low text-sm text-on-surface focus:border-primary focus:outline-none"
                />

                <div className="flex items-center justify-between gap-2">
                  {submitted ? (
                    <span className="text-xs font-medium text-primary">
                      Thank you — your recommendation was added.
                    </span>
                  ) : (
                    <span className="text-xs text-on-surface-variant">
                      Helps fellow Rift Valley travelers plan better
                    </span>
                  )}
                  <button
                    type="submit"
                    className="min-h-[38px] px-4 py-1.5 rounded bg-primary text-on-primary font-label text-xs font-semibold hover:bg-primary-container transition-colors"
                  >
                    Post Recommendation
                  </button>
                </div>
              </form>
            </div>

            {/* Nearby Spots */}
            <div className="border-t border-outline-variant pt-4">
              <h4 className="font-label text-xs font-semibold text-on-surface-variant mb-2.5">
                Explore Nearby
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {nearby.map((spot) => (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => onSelectDestination(spot.id)}
                    className="p-2.5 rounded border border-outline-variant bg-surface-container-low hover:bg-surface-container text-left transition-colors"
                  >
                    <p className="font-label text-xs font-semibold text-on-surface truncate">
                      {spot.name}
                    </p>
                    <p className="font-mono text-[11px] text-on-surface-variant mt-0.5 tabular-nums">
                      {spot.distanceLabel}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
