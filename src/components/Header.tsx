import { useState } from 'react';
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  Plus,
  Minus,
  X,
} from 'lucide-react';
import type { AppView, ProductCategory } from '../types/store';

interface HeaderProps {
  currentView: AppView;
  bagCount: number;
  wishlistCount: number;
  onNavigate: (view: AppView, category?: ProductCategory) => void;
  onOpenSearch: () => void;
  onOpenAccount: () => void;
  onOpenWishlist: () => void;
  onOpenBag: () => void;
  variant?: 'default' | 'product';
  onCloseProduct?: () => void;
}

export function Header({
  currentView,
  bagCount,
  wishlistCount,
  onNavigate,
  onOpenSearch,
  onOpenAccount,
  onOpenWishlist,
  onOpenBag,
  variant = 'default',
  onCloseProduct,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { label: string; view: AppView }[] = [
    { label: 'Shop', view: 'shop' },
    { label: 'New Arrivals', view: 'new-arrivals' },
    { label: 'About DOLOR', view: 'about' },
  ];

  const handleMobileLink = (view: AppView, category?: ProductCategory) => {
    setMobileMenuOpen(false);
    onNavigate(view, category);
  };

  if (variant === 'product') {
    return (
      <header className="sticky top-0 z-30 w-full px-4 md:px-8 pt-5 pb-3 flex items-center justify-between gap-4 bg-showroom-mist/90 backdrop-blur-md showroom-grain border-b border-white/15">
        <button
          type="button"
          onClick={() => onNavigate('showroom')}
          className="font-display text-[20px] md:text-[22px] tracking-[0.22em] text-light-on-surface uppercase whitespace-nowrap shrink-0 cursor-pointer hover:opacity-75 transition-opacity"
        >
          DOLOR
        </button>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onCloseProduct}
            aria-label="Close product view"
            className="w-10 h-10 rounded-full bg-light-surface-container-lowest/85 backdrop-blur-md border border-light-surface-bright/60 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-lowest transition-colors cursor-pointer"
          >
            <X className="w-[18px] h-[18px]" strokeWidth={1.7} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`Shopping Bag (${bagCount} items)`}
            className="h-10 px-3.5 rounded-full bg-light-surface-container-lowest/85 backdrop-blur-md border border-light-surface-bright/60 flex items-center gap-1.5 text-light-on-surface hover:bg-light-surface-container-lowest transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.7} aria-hidden="true" />
            <span className="font-mono text-[12px] tabular-nums">{bagCount}</span>
          </button>
        </div>
      </header>
    );
  }

  return (
    <>
      <header
        className={`${
          currentView === 'showroom' ? 'relative' : 'sticky top-0'
        } z-30 w-full px-4 md:px-8 pt-5 pb-3.5 flex items-center justify-between gap-4 md:gap-8 bg-showroom-mist/90 backdrop-blur-md showroom-grain border-b border-white/15`}
      >
        <button
          type="button"
          onClick={() => onNavigate('showroom')}
          className="font-display text-[20px] md:text-[22px] tracking-[0.22em] text-light-on-surface uppercase whitespace-nowrap shrink-0 cursor-pointer hover:opacity-75 transition-opacity"
        >
          DOLOR
        </button>

        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-8 rounded-full bg-light-surface-container-lowest/75 backdrop-blur-xl border border-light-surface-bright/60 px-8 py-2.5"
        >
          {navItems.map((item) => {
            const isActive = currentView === item.view;
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => onNavigate(item.view, item.view === 'shop' ? 'all' : undefined)}
                className={`font-label text-[12px] font-medium uppercase tracking-[0.08em] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                  isActive
                    ? 'text-light-secondary underline underline-offset-4 decoration-light-secondary/70'
                    : 'text-light-on-surface hover:text-light-secondary'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search catalog"
            className="hidden md:flex w-10 h-10 rounded-full bg-light-surface-container-lowest/85 backdrop-blur-md border border-light-surface-bright/60 items-center justify-center text-light-on-surface hover:bg-light-surface-container-lowest transition-colors cursor-pointer"
          >
            <Search className="w-[18px] h-[18px]" strokeWidth={1.7} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onOpenAccount}
            aria-label="Account"
            className="hidden md:flex w-10 h-10 rounded-full bg-light-surface-container-lowest/85 backdrop-blur-md border border-light-surface-bright/60 items-center justify-center text-light-on-surface hover:bg-light-surface-container-lowest transition-colors cursor-pointer"
          >
            <User className="w-[18px] h-[18px]" strokeWidth={1.7} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onOpenWishlist}
            aria-label={`Wishlist (${wishlistCount} saved)`}
            className="hidden md:flex relative w-10 h-10 rounded-full bg-light-surface-container-lowest/85 backdrop-blur-md border border-light-surface-bright/60 items-center justify-center text-light-on-surface hover:bg-light-surface-container-lowest transition-colors cursor-pointer"
          >
            <Heart
              className="w-[18px] h-[18px]"
              strokeWidth={1.7}
              fill={wishlistCount > 0 ? '#7C5800' : 'none'}
              color={wishlistCount > 0 ? '#7C5800' : 'currentColor'}
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            className="flex lg:hidden w-10 h-10 rounded-full bg-light-surface-container-lowest/85 backdrop-blur-md border border-light-surface-bright/60 items-center justify-center text-light-on-surface hover:bg-light-surface-container-lowest transition-colors cursor-pointer"
          >
            <Plus className="w-[18px] h-[18px]" strokeWidth={1.7} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`Shopping Bag (${bagCount} items)`}
            className="h-10 px-3.5 md:px-4 rounded-full bg-light-surface-container-lowest/85 backdrop-blur-md border border-light-surface-bright/60 flex items-center gap-1.5 text-light-on-surface hover:bg-light-surface-container-lowest transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.7} aria-hidden="true" />
            <span className="font-mono text-[12px] tabular-nums">{bagCount}</span>
          </button>
        </div>
      </header>

      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex flex-col justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <div
            className="absolute inset-0 bg-light-primary/30 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 w-full max-h-[88vh] rounded-t-3xl bg-light-surface-container-lowest/90 backdrop-blur-2xl border-t border-light-surface-bright/70 p-6 flex flex-col text-light-on-surface animate-panel-enter">
            <div className="w-10 h-1 rounded-full bg-light-outline-variant mx-auto mb-5" />
            <div className="flex items-center justify-between mb-6">
              <span className="font-display text-[19px] uppercase tracking-[0.2em]">Menu</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="w-10 h-10 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/50 flex items-center justify-center text-light-on-surface cursor-pointer"
              >
                <Minus className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>

            <nav className="flex flex-col gap-2 overflow-y-auto no-scrollbar flex-1 pb-4">
              <button
                type="button"
                onClick={() => handleMobileLink('showroom')}
                className="w-full text-left rounded-xl bg-light-surface-container-lowest/80 px-4 py-3 font-label text-[12px] font-semibold uppercase tracking-[0.1em] hover:bg-light-surface-container cursor-pointer"
              >
                Interactive Showroom
              </button>
              <button
                type="button"
                onClick={() => handleMobileLink('shop', 'all')}
                className="w-full text-left rounded-xl bg-light-surface-container-lowest/80 px-4 py-3 font-label text-[12px] font-semibold uppercase tracking-[0.1em] hover:bg-light-surface-container cursor-pointer"
              >
                Shop All
              </button>

              <div className="border-b border-light-outline-variant/40 py-3 px-1 flex flex-col gap-1">
                <span className="font-label text-[12px] font-semibold uppercase tracking-[0.1em] text-light-on-surface mb-1">
                  Tailoring & Clothing
                </span>
                <button
                  type="button"
                  onClick={() => handleMobileLink('shop', 'tailoring')}
                  className="text-left pl-3 py-2 font-label text-[12px] uppercase tracking-[0.08em] text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
                >
                  Suits & Blazers
                </button>
                <button
                  type="button"
                  onClick={() => handleMobileLink('shop', 'clothing')}
                  className="text-left pl-3 py-2 font-label text-[12px] uppercase tracking-[0.08em] text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
                >
                  Shirts & Trousers
                </button>
              </div>

              <div className="border-b border-light-outline-variant/40 py-3 px-1 flex flex-col gap-1">
                <span className="font-label text-[12px] font-semibold uppercase tracking-[0.1em] text-light-on-surface mb-1">
                  Objects & Lifestyle
                </span>
                <button
                  type="button"
                  onClick={() => handleMobileLink('shop', 'footwear')}
                  className="text-left pl-3 py-2 font-label text-[12px] uppercase tracking-[0.08em] text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
                >
                  Footwear
                </button>
                <button
                  type="button"
                  onClick={() => handleMobileLink('shop', 'accessories')}
                  className="text-left pl-3 py-2 font-label text-[12px] uppercase tracking-[0.08em] text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
                >
                  Bags & Horology
                </button>
                <button
                  type="button"
                  onClick={() => handleMobileLink('shop', 'lifestyle')}
                  className="text-left pl-3 py-2 font-label text-[12px] uppercase tracking-[0.08em] text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
                >
                  Grooming & Cigars
                </button>
              </div>

              <button
                type="button"
                onClick={() => handleMobileLink('new-arrivals')}
                className="text-left px-1 py-2.5 font-label text-[12px] font-semibold uppercase tracking-[0.1em] cursor-pointer"
              >
                New Arrivals
              </button>
              <button
                type="button"
                onClick={() => handleMobileLink('about')}
                className="text-left px-1 py-2.5 font-label text-[12px] font-semibold uppercase tracking-[0.1em] cursor-pointer"
              >
                About DOLOR
              </button>

              <div className="mt-3 pt-3 border-t border-light-outline-variant/40 grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenSearch();
                  }}
                  className="flex items-center justify-center gap-1.5 rounded-full bg-light-surface-container px-3 py-2.5 font-label text-[11px] uppercase tracking-wider cursor-pointer"
                >
                  <Search className="w-3.5 h-3.5" aria-hidden="true" />
                  Search
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenWishlist();
                  }}
                  className="flex items-center justify-center gap-1.5 rounded-full bg-light-surface-container px-3 py-2.5 font-label text-[11px] uppercase tracking-wider cursor-pointer"
                >
                  <Heart className="w-3.5 h-3.5" aria-hidden="true" />
                  Saved
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAccount();
                  }}
                  className="flex items-center justify-center gap-1.5 rounded-full bg-light-surface-container px-3 py-2.5 font-label text-[11px] uppercase tracking-wider cursor-pointer"
                >
                  <User className="w-3.5 h-3.5" aria-hidden="true" />
                  Account
                </button>
              </div>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
