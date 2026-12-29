import { useState } from 'react';
import { Package } from 'lucide-react';

interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
  cutout?: boolean;
  draggable?: boolean;
}

export function ProductImage({
  src,
  alt,
  className = '',
  cutout = true,
  draggable = false,
}: ProductImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 rounded-xl bg-light-surface-container/60 text-light-on-surface-variant p-4 ${className}`}
      >
        <Package className="w-6 h-6 opacity-60" aria-hidden="true" />
        <span className="font-label text-[11px] uppercase tracking-wider text-center leading-tight">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      draggable={draggable}
      onError={() => setFailed(true)}
      className={`${cutout ? 'product-cutout' : ''} ${className}`}
    />
  );
}
