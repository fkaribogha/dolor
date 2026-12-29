import { useEffect, useState } from 'react';
import { X, Heart } from 'lucide-react';
import { formatPrice } from '../data/products';
import { ProductImage } from './ProductImage';
import type { CurrencyCode, Product } from '../types/store';

interface QuickViewModalProps {
  product: Product | null;
  currency: CurrencyCode;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (productId: string) => void;
  onAddToBag: (payload: {
    product: Product;
    color: string;
    size: string;
    imageUrl: string;
  }) => void;
  onViewFullDetails: (product: Product) => void;
}

export function QuickViewModal({
  product,
  currency,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToBag,
  onViewFullDetails,
}: QuickViewModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0] ?? 'One Size');
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const defaultColor = product.colorways[0]?.name ?? 'Signature';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qv-title"
    >
      <div
        className="absolute inset-0 bg-light-primary/35 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 w-full md:max-w-2xl rounded-t-3xl md:rounded-3xl bg-light-surface-container-lowest/92 backdrop-blur-2xl text-light-on-surface border border-light-surface-bright/60 p-6 md:p-8 shadow-xl animate-panel-enter">
        <div className="w-10 h-1 rounded-full bg-light-outline-variant mx-auto mb-4 md:hidden" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center">
          <div className="rounded-2xl bg-light-surface-container flex items-center justify-center p-6 aspect-[4/3] md:aspect-square">
            <ProductImage
              src={product.imageUrl}
              alt={product.title}
              className="w-full h-full object-contain"
            />
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2
                  id="qv-title"
                  className="font-title text-[17px] md:text-[18px] font-semibold uppercase tracking-[0.04em] text-light-on-surface leading-snug"
                >
                  {product.title}
                </h2>
                <p className="font-mono text-[13px] text-light-secondary tabular-nums mt-1">
                  {formatPrice(product.priceNgn, currency, true)}
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                  className="w-9 h-9 rounded-full bg-light-surface-container flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-high cursor-pointer"
                >
                  <Heart
                    className="w-4 h-4"
                    strokeWidth={1.7}
                    fill={isWishlisted ? '#7C5800' : 'none'}
                    color={isWishlisted ? '#7C5800' : 'currentColor'}
                    aria-hidden="true"
                  />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close Quick View"
                  className="w-9 h-9 rounded-full bg-light-surface-container flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-high cursor-pointer"
                >
                  <X className="w-4 h-4" strokeWidth={1.7} aria-hidden="true" />
                </button>
              </div>
            </div>

            <p className="font-body text-[13px] leading-relaxed text-light-on-surface-variant">
              {product.description}
            </p>

            <div className="flex flex-col gap-2">
              <span className="font-label text-[11px] uppercase tracking-[0.08em] text-light-on-surface-variant">
                Size
              </span>
              <div className="flex flex-wrap gap-1.5">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`rounded-full px-4 py-1.5 font-label text-[12px] uppercase tracking-[0.05em] transition-colors cursor-pointer ${
                        active
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  onAddToBag({
                    product,
                    color: defaultColor,
                    size: selectedSize || product.sizes[0] || 'One Size',
                    imageUrl: product.imageUrl,
                  });
                }}
                className="w-full rounded-full bg-light-primary text-light-on-primary py-3 px-6 font-label text-[12px] font-semibold uppercase tracking-[0.12em] hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                Add to Bag
              </button>
              <button
                type="button"
                onClick={() => onViewFullDetails(product)}
                className="w-full text-center rounded-full border border-light-outline-variant py-2.5 px-6 font-label text-[12px] font-medium uppercase tracking-[0.08em] text-light-on-surface hover:bg-light-surface-container transition-colors cursor-pointer"
              >
                View Full Details
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
