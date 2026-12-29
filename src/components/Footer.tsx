import { Globe, LayoutGrid, Orbit, Pause, Play } from 'lucide-react';
import { CURRENCY_CONFIG } from '../data/products';
import type { AppView, CurrencyCode } from '../types/store';

interface FooterProps {
  currentView: AppView;
  currency: CurrencyCode;
  onCycleCurrency: () => void;
  onNavigate: (view: AppView) => void;
  isOrbitPaused?: boolean;
  onToggleOrbit?: () => void;
  rightSlot?: React.ReactNode;
}

export function Footer({
  currentView,
  currency,
  onCycleCurrency,
  onNavigate,
  isOrbitPaused,
  onToggleOrbit,
  rightSlot,
}: FooterProps) {
  const isShowroom = currentView === 'showroom';

  return (
    <footer className="relative z-30 w-full px-4 md:px-8 pb-6 pt-3 flex items-center justify-between gap-4">
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onCycleCurrency}
          aria-label={`Change currency (currently ${currency})`}
          title="Switch display currency"
          className="h-10 px-3.5 md:px-4 rounded-full bg-light-surface-container-lowest/85 backdrop-blur-md border border-light-surface-bright/60 flex items-center gap-1.5 text-light-on-surface hover:bg-light-surface-container-lowest transition-colors cursor-pointer"
        >
          <Globe className="w-4 h-4" strokeWidth={1.7} aria-hidden="true" />
          <span className="font-mono text-[12px] uppercase tabular-nums hidden sm:inline">
            {CURRENCY_CONFIG[currency].label}
          </span>
          <span className="font-mono text-[12px] uppercase tabular-nums sm:hidden">
            {CURRENCY_CONFIG[currency].symbol}
          </span>
        </button>

        {isShowroom ? (
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            aria-label="Switch to Shop All grid"
            title="Shop All Grid"
            className="w-10 h-10 rounded-full bg-light-surface-container-lowest/85 backdrop-blur-md border border-light-surface-bright/60 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-lowest transition-colors cursor-pointer"
          >
            <LayoutGrid className="w-4 h-4" strokeWidth={1.7} aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate('showroom')}
            aria-label="Return to interactive showroom"
            title="Interactive Showroom"
            className="w-10 h-10 rounded-full bg-light-surface-container-lowest/85 backdrop-blur-md border border-light-surface-bright/60 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-lowest transition-colors cursor-pointer"
          >
            <Orbit className="w-4 h-4" strokeWidth={1.7} aria-hidden="true" />
          </button>
        )}

        {isShowroom && onToggleOrbit && (
          <button
            type="button"
            onClick={onToggleOrbit}
            aria-label={isOrbitPaused ? 'Resume orbital drift' : 'Pause orbital drift'}
            title={isOrbitPaused ? 'Resume orbit' : 'Pause orbit'}
            className="w-10 h-10 rounded-full bg-light-surface-container-lowest/85 backdrop-blur-md border border-light-surface-bright/60 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-lowest transition-colors cursor-pointer"
          >
            {isOrbitPaused ? (
              <Play className="w-3.5 h-3.5 ml-0.5" strokeWidth={1.8} aria-hidden="true" />
            ) : (
              <Pause className="w-3.5 h-3.5" strokeWidth={1.8} aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      <div className="flex items-center gap-4 min-w-0">
        {rightSlot ? (
          rightSlot
        ) : isShowroom ? (
          <p className="font-label text-[12px] uppercase tracking-[0.06em] text-light-on-surface/85 whitespace-nowrap">
            <span className="hidden sm:inline">Click any piece to inspect</span>
            <span className="sm:hidden">Tap piece</span>
          </p>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="font-mono text-[11px] uppercase tracking-[0.06em] text-light-on-surface/75 hover:text-light-on-surface whitespace-nowrap cursor-pointer transition-colors"
          >
            DOLOR · Warri
          </button>
        )}
      </div>
    </footer>
  );
}
