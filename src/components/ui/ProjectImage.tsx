'use client';

import { useState } from 'react';

interface ProjectImageProps {
  src?: string;
  alt: string;
  title: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function ProjectImage({
  src,
  alt,
  title,
  className = '',
  loading = 'lazy',
}: ProjectImageProps) {
  const [hasError, setHasError] = useState(false);
  const showImage = Boolean(src) && !hasError;

  return (
    <>
      {showImage ? (
        // A native image keeps future project URLs flexible even before their domains are known.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          loading={loading}
          onError={() => setHasError(true)}
          className={`absolute inset-0 h-full w-full object-cover ${className}`}
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 rounded-2xl bg-linear-to-br from-indigo-500/25 to-purple-500/25 border border-white/10 flex items-center justify-center text-2xl font-black text-white/50">
            {title.charAt(0)}
          </div>
        </div>
      )}
    </>
  );
}
