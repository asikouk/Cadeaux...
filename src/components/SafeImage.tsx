import { useState } from 'react';
import { Gift } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'lazy',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F9EEF1] via-[#F3DDE3] to-[#EBD0D8] text-[#7A1F3D] ${className}`}
      >
        <Gift className="h-7 w-7 opacity-75" strokeWidth={1.5} />
        {fallbackLabel && (
          <span className="mt-2 px-3 text-center font-serif text-xs font-medium text-[#5E162E]">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
