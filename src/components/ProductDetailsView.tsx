import { useEffect, useMemo, useRef, useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Heart,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { formatPrice, getRelatedProducts } from '../data/products';
import { ProductImage } from './ProductImage';
import type { CurrencyCode, Product } from '../types/store';

interface ProductDetailsViewProps {
  product: Product;
  currency: CurrencyCode;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onAddToBag: (payload: {
    product: Product;
    color: string;
    size: string;
    imageUrl: string;
  }) => void;
  onSelectRelated: (product: Product) => void;
}

interface GallerySlide {
  id: string;
  label: string;
  imageUrl: string;
  colorName?: string;
}

export function ProductDetailsView({
  product,
  currency,
  isWishlisted,
  onToggleWishlist,
  onAddToBag,
  onSelectRelated,
}: ProductDetailsViewProps) {
  const gallerySlides = useMemo<GallerySlide[]>(() => {
    const slides: GallerySlide[] = [];
    const seenUrls = new Set<string>();

    product.angles.forEach((angle, idx) => {
      if (!seenUrls.has(angle.imageUrl)) {
        seenUrls.add(angle.imageUrl);
        const matchingCw = product.colorways.find((c) => c.imageUrl === angle.imageUrl);
        slides.push({
          id: `${product.id}-angle-${idx}`,
          label: angle.label,
          imageUrl: angle.imageUrl,
          colorName: matchingCw?.name,
        });
      }
    });

    product.colorways.forEach((cw, idx) => {
      if (!seenUrls.has(cw.imageUrl)) {
        seenUrls.add(cw.imageUrl);
        slides.push({
          id: `${product.id}-color-${idx}`,
          label: `${cw.name} finish`,
          imageUrl: cw.imageUrl,
          colorName: cw.name,
        });
      }
    });

    return slides;
  }, [product]);

  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number; active: boolean; locked: 'x' | 'y' | null }>({
    x: 0,
    y: 0,
    active: false,
    locked: null,
  });

  const [selectedColor, setSelectedColor] = useState(
    product.colorways[0]?.name ?? 'Signature'
  );
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [sizeError, setSizeError] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  useEffect(() => {
    setActiveSlideIdx(0);
    setDragOffsetPx(0);
    setIsDragging(false);
    setSelectedColor(product.colorways[0]?.name ?? 'Signature');
    setSelectedSize(product.sizes.length === 1 ? product.sizes[0] : '');
    setSizeError(false);
    setInfoOpen(false);
    setMoreOpen(false);
  }, [product]);

  const activeSlide = gallerySlides[activeSlideIdx] ?? gallerySlides[0];
  const activeImage = activeSlide?.imageUrl ?? product.imageUrl;
  const canSwipe = gallerySlides.length > 1;
  const related = getRelatedProducts(product.id, 4);

  const goToSlide = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(gallerySlides.length - 1, nextIdx));
    setActiveSlideIdx(clamped);
    const slideColor = gallerySlides[clamped]?.colorName;
    if (slideColor) {
      setSelectedColor(slideColor);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canSwipe) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    dragStartRef.current = { x: e.clientX, y: e.clientY, active: true, locked: null };
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current.active || !canSwipe) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;

    if (!dragStartRef.current.locked) {
      if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
        dragStartRef.current.locked = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
      }
    }

    if (dragStartRef.current.locked === 'y') {
      return;
    }

    // Apply gentle elastic resistance at the first and last slides
    const atStart = activeSlideIdx === 0 && dx > 0;
    const atEnd = activeSlideIdx === gallerySlides.length - 1 && dx < 0;
    setDragOffsetPx(atStart || atEnd ? dx * 0.3 : dx);
  };

  const finishDrag = (dx: number) => {
    if (dragStartRef.current.locked === 'x' && Math.abs(dx) > 45) {
      if (dx < 0 && activeSlideIdx < gallerySlides.length - 1) {
        goToSlide(activeSlideIdx + 1);
      } else if (dx > 0 && activeSlideIdx > 0) {
        goToSlide(activeSlideIdx - 1);
      }
    }
    dragStartRef.current = { x: 0, y: 0, active: false, locked: null };
    setIsDragging(false);
    setDragOffsetPx(0);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current.active) return;
    const dx = e.clientX - dragStartRef.current.x;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    finishDrag(dx);
  };

  const handlePointerCancel = () => {
    finishDrag(0);
  };

  const handleAdd = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    onAddToBag({
      product,
      color: selectedColor,
      size: selectedSize,
      imageUrl: activeImage,
    });
  };

  return (
    <div className="relative flex-1 w-full flex flex-col justify-between overflow-hidden">
      {/* Soft Radial Glow Behind Hero Product */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(500px circle at 50% 45%, rgba(255, 248, 243, 0.65), rgba(201, 154, 59, 0.16) 50%, transparent 74%)',
        }}
      />

      <main className="relative z-10 flex-1 w-full max-w-[1440px] mx-auto px-4 md:px-8 pt-4 pb-8 md:pb-24 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-8">
        {/* Left Vertical Angle Thumbnails (Desktop) */}
        <div className="hidden lg:flex lg:col-span-2 flex-col gap-3">
          {gallerySlides.map((slide, idx) => {
            const isSelected = activeSlideIdx === idx;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => goToSlide(idx)}
                aria-label={slide.label}
                className={`w-16 h-16 rounded-2xl bg-light-surface-container-lowest/75 p-1.5 flex items-center justify-center transition-all cursor-pointer ${
                  isSelected
                    ? 'border border-light-primary shadow-xs'
                    : 'border border-light-surface-bright/60 opacity-75 hover:opacity-100'
                }`}
              >
                <ProductImage
                  src={slide.imageUrl}
                  alt={`${product.title} — ${slide.label}`}
                  className="w-full h-full object-contain"
                />
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => onToggleWishlist(product.id)}
            aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
            className="w-16 h-11 mt-2 rounded-2xl bg-light-surface-container-lowest/70 border border-light-surface-bright/60 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-lowest transition-colors cursor-pointer"
          >
            <Heart
              className="w-4 h-4"
              strokeWidth={1.7}
              fill={isWishlisted ? '#7C5800' : 'none'}
              color={isWishlisted ? '#7C5800' : 'currentColor'}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Center Swipeable Product Gallery */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center gap-4">
          <div className="relative group w-full max-w-[320px] sm:max-w-[400px] lg:max-w-[490px] aspect-square">
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerCancel}
              aria-label={canSwipe ? 'Swipe to view other images of this item' : product.title}
              className={`w-full h-full overflow-hidden select-none ${
                canSwipe ? 'cursor-grab active:cursor-grabbing' : ''
              }`}
              style={{ touchAction: 'pan-y' }}
            >
              <div
                className={`flex h-full w-full ${
                  isDragging ? '' : 'transition-transform duration-300 ease-out'
                }`}
                style={{
                  transform: `translate3d(calc(-${activeSlideIdx * 100}% + ${dragOffsetPx}px), 0, 0)`,
                }}
              >
                {gallerySlides.map((slide) => (
                  <div
                    key={slide.id}
                    className="w-full h-full shrink-0 flex items-center justify-center p-2"
                  >
                    <ProductImage
                      src={slide.imageUrl}
                      alt={`${product.title} — ${slide.label}`}
                      draggable={false}
                      className="w-full h-full object-contain pointer-events-none"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Subtle Desktop Arrow Controls */}
            {canSwipe && (
              <>
                <button
                  type="button"
                  onClick={() => goToSlide(activeSlideIdx - 1)}
                  disabled={activeSlideIdx === 0}
                  aria-label="Previous image"
                  className={`hidden md:flex absolute left-1 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-light-surface-container-lowest/80 backdrop-blur-md border border-light-surface-bright/60 items-center justify-center text-light-on-surface transition-opacity cursor-pointer ${
                    activeSlideIdx === 0
                      ? 'opacity-0 pointer-events-none'
                      : 'opacity-0 group-hover:opacity-100'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => goToSlide(activeSlideIdx + 1)}
                  disabled={activeSlideIdx === gallerySlides.length - 1}
                  aria-label="Next image"
                  className={`hidden md:flex absolute right-1 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-light-surface-container-lowest/80 backdrop-blur-md border border-light-surface-bright/60 items-center justify-center text-light-on-surface transition-opacity cursor-pointer ${
                    activeSlideIdx === gallerySlides.length - 1
                      ? 'opacity-0 pointer-events-none'
                      : 'opacity-0 group-hover:opacity-100'
                  }`}
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </>
            )}
          </div>

          {/* Slide Dots + Subtle Swipe Hint */}
          {canSwipe && (
            <div className="flex flex-col items-center gap-1.5">
              <div className="flex items-center gap-2">
                {gallerySlides.map((slide, idx) => {
                  const isSelected = activeSlideIdx === idx;
                  return (
                    <button
                      key={`dot-${slide.id}`}
                      type="button"
                      aria-label={`View ${slide.label}`}
                      onClick={() => goToSlide(idx)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        isSelected ? 'w-5 bg-light-primary' : 'w-2 bg-light-outline-variant/90'
                      }`}
                    />
                  );
                })}
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-light-on-surface/65 md:hidden">
                Swipe for views
              </span>
            </div>
          )}
        </div>

        {/* Right Color Swatches & Floating Purchase Card */}
        <div className="lg:col-span-4 flex flex-col items-stretch lg:items-end justify-between gap-5 lg:gap-8 lg:min-h-[460px] lg:py-4">
          {/* Desktop Color Selector */}
          <div className="hidden lg:flex flex-col items-end gap-2.5">
            {product.colorways.map((cw) => {
              const isSelected = selectedColor === cw.name;
              return (
                <div key={cw.name} className="flex items-center gap-3">
                  {isSelected && (
                    <span className="font-label text-[12px] font-medium uppercase tracking-[0.08em] text-light-on-surface">
                      {cw.name}
                    </span>
                  )}
                  <button
                    type="button"
                    aria-label={`Select color ${cw.name}`}
                    onClick={() => {
                      setSelectedColor(cw.name);
                      const slideIdx = gallerySlides.findIndex(
                        (s) => s.imageUrl === cw.imageUrl
                      );
                      if (slideIdx >= 0) {
                        setActiveSlideIdx(slideIdx);
                      }
                    }}
                    className={`rounded-full cursor-pointer transition-transform ${
                      cw.swatchClass
                    } ${
                      isSelected
                        ? 'w-7 h-7 border-2 border-light-primary scale-105'
                        : 'w-6 h-6 border border-light-surface-bright hover:scale-105'
                    }`}
                  />
                </div>
              );
            })}
          </div>

          {/* Expandable Info Panel */}
          {infoOpen && (
            <div className="w-full rounded-3xl bg-light-surface-container-lowest/88 backdrop-blur-xl border border-light-surface-bright/60 p-5 md:p-6 flex flex-col gap-2.5 animate-panel-enter">
              <div className="flex items-center justify-between">
                <span className="font-label text-[12px] font-semibold uppercase tracking-[0.08em] text-light-on-surface">
                  Specifications & Care
                </span>
                <button
                  type="button"
                  onClick={() => setInfoOpen(false)}
                  aria-label="Close specifications"
                  className="w-7 h-7 rounded-full bg-light-surface-container flex items-center justify-center text-light-on-surface cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
              <p className="font-body text-[13px] leading-relaxed text-light-on-surface-variant">
                {product.description}
              </p>
              <p className="font-body text-[13px] leading-relaxed text-light-on-surface-variant">
                {product.specifications}
              </p>
              <p className="font-mono text-[12px] text-light-on-surface/75 pt-1">
                {product.originNote}
              </p>
            </div>
          )}

          {/* Contiguous Floating Purchase Card */}
          <article className="w-full rounded-3xl bg-light-surface-container-lowest/82 backdrop-blur-xl border border-light-surface-bright/60 p-5 md:p-6 flex flex-col gap-4 shadow-xs">
            <header className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h1 className="font-title text-[14px] md:text-[15px] font-semibold uppercase tracking-[0.06em] text-light-on-surface leading-snug">
                  {product.title}
                </h1>
                <p className="font-body text-[12px] text-light-on-surface-variant mt-0.5">
                  {product.collectionTag} · {product.availability}
                </p>
              </div>
              <div className="text-right shrink-0">
                <span className="font-mono text-[13px] md:text-[14px] text-light-on-surface tabular-nums block">
                  {formatPrice(product.priceNgn, currency, true)}
                </span>
                {product.compareAtPriceNgn && (
                  <span className="font-mono text-[11px] text-light-on-surface/55 line-through tabular-nums">
                    {formatPrice(product.compareAtPriceNgn, currency)}
                  </span>
                )}
              </div>
            </header>

            <div className="flex items-center gap-2">
              {/* Mobile Color Swatch Button */}
              {product.colorways.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    const currentIdx = product.colorways.findIndex(
                      (c) => c.name === selectedColor
                    );
                    const next =
                      product.colorways[(currentIdx + 1) % product.colorways.length];
                    setSelectedColor(next.name);
                    const slideIdx = gallerySlides.findIndex(
                      (s) => s.imageUrl === next.imageUrl
                    );
                    if (slideIdx >= 0) {
                      setActiveSlideIdx(slideIdx);
                    }
                  }}
                  aria-label={`Colorway ${selectedColor}, click to cycle`}
                  className="lg:hidden shrink-0 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/60 px-3 py-2 flex items-center gap-1.5 cursor-pointer"
                >
                  <span
                    className={`w-3.5 h-3.5 rounded-full border border-light-primary ${
                      product.colorways.find((c) => c.name === selectedColor)
                        ?.swatchClass ?? 'bg-light-surface-dim'
                    }`}
                  />
                  <span className="font-label text-[11px] uppercase tracking-[0.05em] text-light-on-surface whitespace-nowrap">
                    {selectedColor.split(' ')[0]}
                  </span>
                </button>
              )}

              <div className="relative flex-1 min-w-0">
                <select
                  aria-label="Choose a size"
                  value={selectedSize}
                  onChange={(e) => {
                    setSelectedSize(e.target.value);
                    setSizeError(false);
                  }}
                  className={`w-full appearance-none rounded-full bg-light-surface-container-lowest border pl-4 pr-9 py-2.5 font-label text-[12px] uppercase tracking-[0.06em] text-light-on-surface cursor-pointer focus:outline-none focus:ring-1 focus:ring-light-primary ${
                    sizeError ? 'border-light-error' : 'border-light-outline-variant/60'
                  }`}
                >
                  <option value="">Choose a size</option>
                  {product.sizes.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="w-3.5 h-3.5 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-light-on-surface"
                  aria-hidden="true"
                />
              </div>

              <button
                type="button"
                onClick={() => setInfoOpen((prev) => !prev)}
                className={`shrink-0 rounded-full border px-4 py-2.5 font-label text-[12px] uppercase tracking-[0.06em] transition-colors cursor-pointer ${
                  infoOpen
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface-container-lowest border-light-outline-variant/60 text-light-on-surface hover:bg-light-surface-container'
                }`}
              >
                Info
              </button>
            </div>

            {sizeError && (
              <p className="font-body text-[12px] text-light-error -mt-2">
                Please select a size before adding to bag.
              </p>
            )}

            <button
              type="button"
              onClick={handleAdd}
              className="w-full rounded-full bg-light-primary text-light-on-primary py-3.5 px-6 font-label text-[12px] font-semibold uppercase tracking-[0.12em] hover:bg-light-primary-container transition-colors duration-150 cursor-pointer"
            >
              Add to Bag
            </button>
          </article>

          {/* More Like This Toggle */}
          <button
            type="button"
            onClick={() => setMoreOpen((prev) => !prev)}
            className="w-full lg:w-auto rounded-full bg-light-surface-container-lowest/85 backdrop-blur-md border border-light-surface-bright/60 px-6 py-2.5 font-label text-[12px] font-medium uppercase tracking-[0.08em] text-light-on-surface flex items-center justify-between lg:justify-center gap-3 hover:bg-light-surface-container-lowest transition-colors cursor-pointer"
          >
            <span>More Like This</span>
            {moreOpen ? (
              <Minus className="w-4 h-4" strokeWidth={1.7} aria-hidden="true" />
            ) : (
              <Plus className="w-4 h-4" strokeWidth={1.7} aria-hidden="true" />
            )}
          </button>
        </div>
      </main>

      {/* Expandable Related Pieces Bottom Drawer */}
      {moreOpen && (
        <section
          aria-label="Related pieces"
          className="fixed bottom-4 left-4 right-4 lg:bottom-6 lg:left-8 lg:right-[24rem] z-40 rounded-3xl bg-light-surface-container-lowest/95 backdrop-blur-2xl border border-light-surface-bright/60 p-5 md:p-6 shadow-lg animate-panel-enter"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="font-label text-[12px] font-semibold uppercase tracking-[0.1em] text-light-on-surface">
              Related Pieces
            </span>
            <button
              type="button"
              onClick={() => setMoreOpen(false)}
              aria-label="Close related pieces"
              className="w-8 h-8 rounded-full border border-light-outline-variant/60 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {related.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectRelated(item)}
                className="flex flex-col items-center gap-1.5 p-2.5 rounded-2xl hover:bg-light-surface-container transition-colors cursor-pointer text-center"
              >
                <div className="w-20 h-20 md:w-24 md:h-24 flex items-center justify-center">
                  <ProductImage
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-contain"
                  />
                </div>
                <span className="font-label text-[11px] uppercase tracking-[0.06em] text-light-on-surface line-clamp-1">
                  {item.shortTitle}
                </span>
                <span className="font-mono text-[11px] text-light-on-surface/70 tabular-nums">
                  {formatPrice(item.priceNgn, currency)}
                </span>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
