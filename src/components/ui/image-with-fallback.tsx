'use client';

import { useState } from 'react';

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
  wrapperClassName?: string;
}

export default function ImageWithFallback({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  fallbackSrc = 'https://images.unsplash.com/photo-1542884998-3c0d483c1ba0?auto=format&fit=crop&w=1200&q=80', // Premium default fallback (Kumbh Mela theme)
  ...props
}: ImageWithFallbackProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-gray-100 w-full h-full ${wrapperClassName}`}>
      {/* Loading Shimmer State */}
      {isLoading && !error && (
        <div className="absolute inset-0 shimmer z-10" />
      )}
      
      {/* Actual Image */}
      <img
        src={error ? fallbackSrc : src}
        alt={alt || 'Image'}
        className={`w-full h-full object-cover transition-opacity duration-300 ${isLoading ? 'opacity-0' : 'opacity-100'} ${className}`}
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setError(true);
          setIsLoading(false);
        }}
        {...props}
      />
    </div>
  );
}
