import { useEffect } from 'react';
import { X, Trash2 } from 'lucide-react';
import { PRODUCTS, formatPrice } from '../data/products';
import { ProductImage } from './ProductImage';
import type { CurrencyCode, Product } from '../types/store';

interface WishlistDrawerProps {
  open: boolean;
  wishlistIds: string[];
  currency: CurrencyCode;
  onClose: () => void;
  onRemove: (productId: string) => void;
  onOpenProduct: (product: Product) => void;
  onMoveToBag: (product: Product) => void;
}

export function WishlistDrawer({
  open,
  wishlistIds,
  currency,
  onClose,
  onRemove,
  onOpenProduct,
  onMoveToBag,
}: WishlistDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const savedProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end p-2 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wishlist-drawer-title"
    >
      <div
        className="absolute inset-0 bg-light-primary/28 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 h-full max-w-md w-full rounded-3xl bg-light-surface-container-lowest/90 backdrop-blur-2xl border border-light-surface-bright/65 p-6 md:p-7 text-light-on-surface flex flex-col shadow-xl animate-panel-enter">
        <header className="flex items-center justify-between mb-6 shrink-0">
          <h2
            id="wishlist-drawer-title"
            className="font-title text-[14px] font-semibold uppercase tracking-[0.16em]"
          >
            Wishlist ({savedProducts.length})
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="w-9 h-9 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/45 flex items-center justify-center hover:bg-light-surface-container cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto flex flex-col gap-3 pr-1">
          {savedProducts.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center gap-3 py-12">
              <p className="font-display text-[22px] text-light-on-surface">
                No saved pieces yet
              </p>
              <p className="font-body text-[13px] text-light-on-surface-variant max-w-[240px]">
                Tap the heart icon on any piece to curate your personal shortlist.
              </p>
            </div>
          ) : (
            savedProducts.map((product) => (
              <div
                key={product.id}
                className="flex items-center gap-3.5 p-3 rounded-2xl bg-light-surface-container-lowest/75 border border-light-outline-variant/25"
              >
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenProduct(product);
                  }}
                  className="w-20 h-20 rounded-xl bg-light-surface-container p-1.5 flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <ProductImage
                    src={product.imageUrl}
                    alt={product.title}
                    className="w-full h-full object-contain"
                  />
                </button>
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenProduct(product);
                      }}
                      className="font-label text-[12px] font-medium uppercase tracking-[0.06em] text-left truncate hover:text-light-secondary cursor-pointer"
                    >
                      {product.title}
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemove(product.id)}
                      aria-label={`Remove ${product.title} from wishlist`}
                      className="text-light-on-surface-variant hover:text-light-error cursor-pointer shrink-0 p-0.5"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                  <p className="font-mono text-[12px] text-light-secondary tabular-nums">
                    {formatPrice(product.priceNgn, currency)}
                  </p>
                  <button
                    type="button"
                    onClick={() => onMoveToBag(product)}
                    className="self-start mt-1 rounded-full bg-light-primary text-light-on-primary px-3.5 py-1 font-label text-[11px] uppercase tracking-[0.08em] hover:bg-light-primary-container transition-colors cursor-pointer"
                  >
                    Add to Bag
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
