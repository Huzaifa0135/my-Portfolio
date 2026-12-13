import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
}: ResilientImageProps) {
  // Sirf track karna hai ke image load hui ya nahi
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-[var(--bg-surface-elevated)] text-[var(--text-muted)] p-6 text-center ${className}`}
      >
        <ImageIcon className="w-7 h-7 text-[#FF3B2F]/80" aria-hidden="true" />
        <span className="text-xs font-medium text-[var(--text-muted)]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src} // <--- Direct src use karein, koi BASE_URL add na karein
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}