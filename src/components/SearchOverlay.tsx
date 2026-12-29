import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { PRODUCTS, formatPrice } from '../data/products';
import { ProductImage } from './ProductImage';
import type { CurrencyCode, Product } from '../types/store';

interface SearchOverlayProps {
  open: boolean;
  currency: CurrencyCode;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export function SearchOverlay({
  open,
  currency,
  onClose,
  onSelectProduct,
}: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.collectionTag.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 md:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search DOLOR catalog"
    >
      <div
        className="absolute inset-0 bg-light-primary/30 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-2xl rounded-3xl bg-light-surface-container-lowest/92 backdrop-blur-2xl border border-light-surface-bright/65 p-5 md:p-6 shadow-xl animate-panel-enter">
        <div className="flex items-center gap-3 pb-4 border-b border-light-outline-variant/45">
          <Search className="w-5 h-5 text-light-on-surface-variant shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search suits, coats, loafers, oud, watches..."
            className="flex-1 bg-transparent font-body text-[15px] text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-9 h-9 rounded-full bg-light-surface-container flex items-center justify-center hover:bg-light-surface-container-high cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="pt-4 max-h-[60vh] overflow-y-auto">
          <p className="font-label text-[11px] uppercase tracking-[0.08em] text-light-on-surface-variant mb-3">
            {query.trim()
              ? `${results.length} ${results.length === 1 ? 'result' : 'results'}`
              : 'Featured Pieces'}
          </p>

          {results.length === 0 ? (
            <p className="py-10 text-center font-body text-[14px] text-light-on-surface-variant">
              No pieces found for "{query}".
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {results.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => {
                    onSelectProduct(product);
                    onClose();
                  }}
                  className="flex items-center gap-3 p-2.5 rounded-2xl hover:bg-light-surface-container text-left transition-colors cursor-pointer"
                >
                  <div className="w-14 h-14 rounded-xl bg-light-surface-container-low p-1 flex items-center justify-center shrink-0">
                    <ProductImage
                      src={product.imageUrl}
                      alt={product.title}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-label text-[12px] font-medium uppercase tracking-[0.06em] text-light-on-surface truncate">
                      {product.title}
                    </p>
                    <p className="font-mono text-[12px] text-light-secondary tabular-nums">
                      {formatPrice(product.priceNgn, currency)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
