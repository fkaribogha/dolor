import { ArrowRight } from 'lucide-react';
import { MONOGRAM_LOGO_URL } from '../data/products';
import type { AppView } from '../types/store';

interface AboutViewProps {
  onNavigate: (view: AppView) => void;
}

export function AboutView({ onNavigate }: AboutViewProps) {
  return (
    <main className="relative flex-1 w-full max-w-[1100px] mx-auto px-4 md:px-8 py-10 md:py-16 flex flex-col gap-12">
      {/* Editorial Hero */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-7 flex flex-col gap-5">
          <p className="font-label text-[12px] uppercase tracking-[0.14em] text-light-on-surface/75">
            Warri · Contemporary Menswear
          </p>
          <h1 className="font-display text-[36px] md:text-[52px] leading-[1.08] tracking-[-0.02em] text-light-on-surface font-medium text-balance">
            Sculptural tailoring suspended in quiet light.
          </h1>
          <p className="font-body text-[15px] leading-[1.7] text-light-on-surface/85 max-w-xl">
            DOLOR conceives garments and ritual objects as architectural forms. Every double-breasted
            canvas, cashmere overcoat, calfskin loafer, and small-batch extrait is developed for poise,
            longevity, and effortless drape across Nigeria, UK, and Italy.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('showroom')}
              className="rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-label text-[12px] font-semibold uppercase tracking-[0.1em] flex items-center gap-2 hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              <span>Enter Showroom</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="rounded-full bg-light-surface-container-lowest/80 border border-light-surface-bright/60 text-light-on-surface px-6 py-3 font-label text-[12px] font-medium uppercase tracking-[0.1em] hover:bg-light-surface-container-lowest transition-colors cursor-pointer"
            >
              Explore Archive
            </button>
          </div>
        </div>

        <div className="md:col-span-5 flex items-center justify-center py-6">
          <div className="relative w-64 h-64 md:w-72 md:h-72 rounded-full border border-white/30 flex items-center justify-center">
            <div className="absolute inset-4 rounded-full border border-dashed border-white/25" />
            <img
              src={MONOGRAM_LOGO_URL}
              alt="DOLOR monogram"
              referrerPolicy="no-referrer"
              className="w-44 h-auto object-contain product-cutout opacity-85"
            />
          </div>
        </div>
      </section>

      {/* Hairline-divided Pillars */}
      <section className="border-t border-light-on-surface/15 pt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-[12px] text-light-secondary tabular-nums">01</span>
          <h2 className="font-display text-[24px] text-light-on-surface font-medium">
            Material Discipline
          </h2>
          <p className="font-body text-[14px] leading-relaxed text-light-on-surface/80">
            Super 150s Italian virgin wool, double-faced cashmere, French box calfskin, and natural
            horn hardware sourced directly from family-owned mills.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <span className="font-mono text-[12px] text-light-secondary tabular-nums">02</span>
          <h2 className="font-display text-[24px] text-light-on-surface font-medium">
            Shipping & Policies
          </h2>
          <p className="font-body text-[14px] leading-relaxed text-light-on-surface/80">
            Orders dispatch insured from our Warri Galleria within 48 hours. Worldwide express
            courier delivery with complimentary 14-day returns on unworn pieces.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <span className="font-mono text-[12px] text-light-secondary tabular-nums">03</span>
          <h2 className="font-display text-[24px] text-light-on-surface font-medium">
            Private Appointments
          </h2>
          <p className="font-body text-[14px] leading-relaxed text-light-on-surface/80">
            Apparels alterations, suiting commissions, and private fragrance consultations are
            arranged through our Abuja branch Tuesday through Saturday.
          </p>
        </div>
      </section>

      {/* Quiet Footer Credit */}
      <section className="border-t border-light-on-surface/15 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12px] font-mono text-light-on-surface/70">
        <span>info@dolormen.com · Airport road, Warri</span>
        <span>Website template by <a className='text-[#7C5800] underline' target='_blank' href="https://wa.me/2348153691027">Fkay Aribogha</a></span>
      </section>
    </main>
  );
}
