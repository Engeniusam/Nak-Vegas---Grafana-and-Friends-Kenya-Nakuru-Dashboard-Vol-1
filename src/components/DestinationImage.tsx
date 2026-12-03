import {useState} from 'react';
import {Compass} from 'lucide-react';

interface DestinationImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function DestinationImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
}: DestinationImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-primary via-primary-container to-inverse-surface text-on-primary p-4 text-center ${className}`}
      >
        <Compass className="w-8 h-8 text-secondary-container mb-2" aria-hidden="true" />
        <span className="font-headline text-sm font-semibold text-balance">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
