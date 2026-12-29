import { useMemo, useState } from 'react';
import { Heart, ChevronDown } from 'lucide-react';
import { CATEGORIES, PRODUCTS, formatPrice } from '../data/products';
import { ProductImage } from './ProductImage';
import type { AppView, CurrencyCode, Product, ProductCategory } from '../types/store';

interface ShopAllViewProps {
  mode: 'shop' | 'new-arrivals';
  selectedCategory: ProductCategory;
  onCategoryChange: (category: ProductCategory) => void;
  currency: CurrencyCode;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onOpenProduct: (product: Product) => void;
  onNavigate: (view: AppView) => void;
  page: number;
  onPageChange: (page: number) => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

const PAGE_SIZE = 10;

export function ShopAllView({
  mode,
  selectedCategory,
  onCategoryChange,
  currency,
  wishlistIds,
  onToggleWishlist,
  onOpenProduct,
  page,
  onPageChange,
}: ShopAllViewProps) {
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (mode === 'new-arrivals') {
      list = list.filter((p) => p.isNew);
    }

    if (mode === 'shop' && selectedCategory !== 'all') {
      list = list.filter((p) => p.category === selectedCategory);
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.priceNgn - b.priceNgn);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.priceNgn - a.priceNgn);
    } else if (sortBy === 'name-asc') {
      list.sort((a, b) => a.title.localeCompare(b.title));
    }

    return list;
  }, [mode, selectedCategory, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const headingTitle = mode === 'new-arrivals' ? 'New Arrivals' : 'Shop All';
  const subtitle =
    mode === 'new-arrivals'
      ? 'Seasonal releases crafted in limited studio runs.'
      : undefined;

  return (
    <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 md:px-8 py-6 md:py-8 flex flex-col gap-8">
      {/* Heading, Count, Category Pills & Sort */}
      <section className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="flex flex-col gap-1">
          <div className="flex items-baseline gap-4">
            <h1 className="font-display text-[30px] md:text-[40px] leading-[1.12] tracking-[-0.015em] text-white font-medium drop-shadow-[0_1px_1px_rgba(28,25,23,0.18)]">
              {headingTitle}
            </h1>
            <span className="font-mono text-[12px] md:text-[13px] text-white/90 tabular-nums whitespace-nowrap drop-shadow-[0_1px_1px_rgba(28,25,23,0.16)]">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
            </span>
          </div>
          {subtitle && (
            <p className="font-body text-[13px] text-white/90 drop-shadow-[0_1px_1px_rgba(28,25,23,0.14)]">
              {subtitle}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {mode === 'shop' && (
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 max-w-full">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      onCategoryChange(cat.id);
                      onPageChange(1);
                    }}
                    className={`shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 font-label text-[12px] uppercase tracking-[0.06em] transition-colors cursor-pointer ${
                      active
                        ? 'bg-light-primary text-white'
                        : 'bg-light-surface-container-lowest/80 text-light-on-surface hover:bg-light-surface-container-lowest'
                    }`}
                  >
                    <span className="hidden sm:inline">{cat.label}</span>
                    <span className="sm:hidden">{cat.mobileLabel}</span>
                  </button>
                );
              })}
            </div>
          )}

          <div className="relative shrink-0">
            <select
              aria-label="Sort products"
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value as SortOption);
                onPageChange(1);
              }}
              className="appearance-none rounded-full bg-light-surface-container-lowest/88 border border-light-surface-bright/60 pl-4 pr-9 py-1.5 font-label text-[12px] uppercase tracking-[0.06em] text-light-on-surface cursor-pointer focus:outline-none focus:ring-1 focus:ring-light-primary"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
            <ChevronDown
              className="w-3.5 h-3.5 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-light-on-surface"
              aria-hidden="true"
            />
          </div>
        </div>
      </section>

      {/* Editorial Product Grid */}
      {paginatedProducts.length === 0 ? (
        <div className="py-20 text-center flex flex-col items-center gap-4">
          <p className="font-display text-[24px] text-white">
            No pieces match this selection.
          </p>
          <button
            type="button"
            onClick={() => {
              onCategoryChange('all');
              setSortBy('featured');
              onPageChange(1);
            }}
            className="rounded-full bg-light-primary text-white px-6 py-2.5 font-label text-[12px] uppercase tracking-[0.08em] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-4 md:gap-x-8 gap-y-10 items-stretch">
          {paginatedProducts.map((product) => {
            const isSaved = wishlistIds.includes(product.id);
            return (
              <article
                key={product.id}
                className="group relative flex flex-col items-center text-center gap-3"
              >
                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-label={isSaved ? `Remove ${product.title} from wishlist` : `Save ${product.title} to wishlist`}
                  className={`absolute right-2 top-2 z-10 w-8 h-8 rounded-full bg-light-surface-container-lowest/85 backdrop-blur-sm flex items-center justify-center transition-all duration-150 cursor-pointer ${
                    isSaved
                      ? 'opacity-100 text-light-secondary'
                      : 'opacity-100 md:opacity-0 md:group-hover:opacity-100 text-light-on-surface hover:text-light-secondary'
                  }`}
                >
                  <Heart
                    className="w-4 h-4"
                    strokeWidth={1.7}
                    fill={isSaved ? '#7C5800' : 'none'}
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => onOpenProduct(product)}
                  className="w-full aspect-square flex items-center justify-center p-3 md:p-4 bg-light-surface-container-lowest/90 md:bg-transparent border border-white/60 md:border-0 shadow-xs md:shadow-none transition-transform duration-300 group-hover:-translate-y-1 cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <ProductImage
                    src={product.imageUrl}
                    alt={product.title}
                    className="w-full h-full object-contain"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => onOpenProduct(product)}
                  className="flex flex-col items-center gap-1 mt-auto cursor-pointer"
                >
                  <h2 className="font-label text-[12px] font-semibold uppercase tracking-[0.07em] text-white group-hover:text-light-secondary-container transition-colors drop-shadow-[0_1px_1px_rgba(28,25,23,0.18)]">
                    {product.title}
                  </h2>
                  <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5">
                    <span className="font-mono text-[12px] md:text-[13px] text-white tabular-nums drop-shadow-[0_1px_1px_rgba(28,25,23,0.18)]">
                      {formatPrice(product.priceNgn, currency)}
                    </span>
                    {product.compareAtPriceNgn && (
                      <span className="font-mono text-[11px] md:text-[12px] text-white/75 line-through tabular-nums">
                        {formatPrice(product.compareAtPriceNgn, currency)}
                      </span>
                    )}
                  </div>
                  <p className="font-body text-[11px] text-white/85 drop-shadow-[0_1px_1px_rgba(28,25,23,0.14)]">
                    {product.collectionTag}
                  </p>
                </button>
              </article>
            );
          })}
        </section>
      )}

      {/* Subtle inline pagination strip when multiple pages exist */}
      {totalPages > 1 && (
        <div className="flex items-center justify-end gap-4 pt-4 font-mono text-[12px] text-white drop-shadow-[0_1px_1px_rgba(28,25,23,0.18)]">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pNum) => (
            <button
              key={pNum}
              type="button"
              onClick={() => {
                onPageChange(pNum);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`cursor-pointer tabular-nums px-1 py-0.5 ${
                pNum === safePage
                  ? 'underline underline-offset-4 font-medium text-white'
                  : 'text-white/75 hover:text-white'
              }`}
            >
              {pNum}
            </button>
          ))}
          {safePage < totalPages && (
            <button
              type="button"
              onClick={() => {
                onPageChange(safePage + 1);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-white hover:underline underline-offset-4 cursor-pointer"
            >
              Next
            </button>
          )}
        </div>
      )}
    </main>
  );
}
