import { useEffect, useRef, useState } from 'react';
import { MONOGRAM_LOGO_URL, PRODUCTS, formatPrice } from '../data/products';
import { ProductImage } from './ProductImage';
import type { CurrencyCode, Product } from '../types/store';

interface ShowroomViewProps {
  currency: CurrencyCode;
  isOrbitPaused: boolean;
  onSelectProduct: (product: Product) => void;
}

interface OrbitConfig {
  productId: string;
  ring: 'inner' | 'outer';
  baseAngle: number; // radians
  sizeClass: string;
  imgClass: string;
  bobPhase: number;
  bobAmp: number;
  showOnMobile?: boolean;
  mobileAngle?: number;
}

const ORBIT_CONFIGS: OrbitConfig[] = [
  // Inner orbital ring (clockwise) — 4 sculptural pieces close around the center suit
  {
    productId: 'camel-coat',
    ring: 'inner',
    baseAngle: -Math.PI * 0.78,
    sizeClass: 'w-32 h-32 lg:w-40 lg:h-40',
    imgClass: 'w-28 h-28 lg:w-36 lg:h-36',
    bobPhase: 0.4,
    bobAmp: 7,
    showOnMobile: true,
    mobileAngle: -Math.PI * 0.75,
  },
  {
    productId: 'cigar-case',
    ring: 'inner',
    baseAngle: -Math.PI * 0.22,
    sizeClass: 'w-24 h-24 lg:w-28 lg:h-28',
    imgClass: 'w-20 h-20 lg:w-24 lg:h-24',
    bobPhase: 1.9,
    bobAmp: 6,
  },
  {
    productId: 'leather-loafers',
    ring: 'inner',
    baseAngle: Math.PI * 0.24,
    sizeClass: 'w-28 h-28 lg:w-32 lg:h-32',
    imgClass: 'w-24 h-24 lg:w-28 lg:h-28',
    bobPhase: 3.1,
    bobAmp: 8,
    showOnMobile: true,
    mobileAngle: Math.PI * 0.25,
  },
  {
    productId: 'oud-fragrance',
    ring: 'inner',
    baseAngle: Math.PI * 0.78,
    sizeClass: 'w-28 h-28 lg:w-32 lg:h-32',
    imgClass: 'w-24 h-24 lg:w-28 lg:h-28',
    bobPhase: 4.5,
    bobAmp: 7,
    showOnMobile: true,
    mobileAngle: Math.PI * 0.75,
  },

  // Outer orbital ring (counter-clockwise) — 6 pieces sweeping the wide gallery circumference
  {
    productId: 'navy-blazer',
    ring: 'outer',
    baseAngle: -Math.PI * 0.5,
    sizeClass: 'w-32 h-32 lg:w-36 lg:h-36',
    imgClass: 'w-28 h-28 lg:w-32 lg:h-32',
    bobPhase: 0.9,
    bobAmp: 9,
  },
  {
    productId: 'silk-shirt',
    ring: 'outer',
    baseAngle: -Math.PI * 0.14,
    sizeClass: 'w-28 h-28 lg:w-36 lg:h-36',
    imgClass: 'w-24 h-24 lg:w-32 lg:h-32',
    bobPhase: 2.3,
    bobAmp: 8,
  },
  {
    productId: 'weekender-bag',
    ring: 'outer',
    baseAngle: Math.PI * 0.17,
    sizeClass: 'w-32 h-32 lg:w-36 lg:h-36',
    imgClass: 'w-28 h-28 lg:w-32 lg:h-32',
    bobPhase: 3.7,
    bobAmp: 7,
  },
  {
    productId: 'pleated-trousers',
    ring: 'outer',
    baseAngle: Math.PI * 0.5,
    sizeClass: 'w-28 h-28 lg:w-36 lg:h-36',
    imgClass: 'w-24 h-24 lg:w-32 lg:h-32',
    bobPhase: 5.1,
    bobAmp: 8,
  },
  {
    productId: 'sunglasses',
    ring: 'outer',
    baseAngle: Math.PI * 0.84,
    sizeClass: 'w-24 h-24 lg:w-28 lg:h-28',
    imgClass: 'w-20 h-20 lg:w-24 lg:h-24',
    bobPhase: 1.3,
    bobAmp: 6,
    showOnMobile: true,
    mobileAngle: -Math.PI * 0.25,
  },
  {
    productId: 'chronograph-watch',
    ring: 'outer',
    baseAngle: -Math.PI * 0.86,
    sizeClass: 'w-24 h-24 lg:w-28 lg:h-28',
    imgClass: 'w-20 h-20 lg:w-24 lg:h-24',
    bobPhase: 2.8,
    bobAmp: 7,
  },
];

export function ShowroomView({
  currency,
  isOrbitPaused,
  onSelectProduct,
}: ShowroomViewProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const innerRingRef = useRef<HTMLDivElement | null>(null);
  const outerRingRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0, active: false });
  const hoveredIdxRef = useRef<number | null>(null);
  const pausedRef = useRef(isOrbitPaused);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const centerProduct = PRODUCTS.find((p) => p.id === 'obsidian-suit') ?? PRODUCTS[0];

  useEffect(() => {
    pausedRef.current = isOrbitPaused;
  }, [isOrbitPaused]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let lastTime = performance.now();
    let innerPhase = 0;
    let outerPhase = 0;
    let elapsed = 0;
    let speedFactor = prefersReduced ? 0 : 1;

    const INNER_SPEED = 0.14; // rad/sec clockwise (~45s full circle)
    const OUTER_SPEED = -0.095; // rad/sec counter-clockwise (~66s full circle)

    const updatePositions = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const shouldPause = prefersReduced || pausedRef.current || hoveredIdxRef.current !== null;
      const targetSpeed = shouldPause ? 0 : 1;
      // Smooth exponential ease for pausing/resuming
      speedFactor += (targetSpeed - speedFactor) * Math.min(1, dt * 6);

      innerPhase += INNER_SPEED * dt * speedFactor;
      outerPhase += OUTER_SPEED * dt * speedFactor;
      elapsed += dt * (prefersReduced ? 0 : 0.35 + speedFactor * 0.65);

      const stage = stageRef.current;
      if (stage) {
        const w = stage.clientWidth;
        const h = stage.clientHeight;
        const isMobile = window.innerWidth < 768;

        // Calculate clean circular/elliptical orbital radii responsive to stage dimensions
        const innerRx = isMobile
          ? Math.min(w * 0.37, 155)
          : Math.min(w * 0.23, 270);
        const innerRy = isMobile
          ? Math.min(h * 0.34, 215)
          : Math.min(h * 0.30, 200);

        const outerRx = isMobile
          ? innerRx
          : Math.min(w * 0.41, 495);
        const outerRy = isMobile
          ? innerRy
          : Math.min(h * 0.40, 285);

        if (innerRingRef.current) {
          innerRingRef.current.style.width = `${innerRx * 2}px`;
          innerRingRef.current.style.height = `${innerRy * 2}px`;
        }
        if (outerRingRef.current) {
          outerRingRef.current.style.width = `${outerRx * 2}px`;
          outerRingRef.current.style.height = `${outerRy * 2}px`;
        }

        const stageRect = stage.getBoundingClientRect();
        const centerX = stageRect.left + w / 2;
        const centerY = stageRect.top + h / 2;

        ORBIT_CONFIGS.forEach((cfg, idx) => {
          const el = itemRefs.current[idx];
          if (!el) return;

          if (isMobile && !cfg.showOnMobile) {
            return;
          }

          const angle = isMobile
            ? (cfg.mobileAngle ?? cfg.baseAngle) + innerPhase * 1.15
            : cfg.baseAngle + (cfg.ring === 'inner' ? innerPhase : outerPhase);

          const rx = isMobile ? innerRx : cfg.ring === 'inner' ? innerRx : outerRx;
          const ry = isMobile ? innerRy : cfg.ring === 'inner' ? innerRy : outerRy;

          let x = Math.cos(angle) * rx;
          let y = Math.sin(angle) * ry;

          // Subtle vertical floating bob suspended along the circle
          const bob = Math.sin(elapsed * 1.55 + cfg.bobPhase) * cfg.bobAmp;
          y += bob;

          // Subtle depth scale (items at the bottom arc feel slightly closer)
          const depthScale = 0.94 + ((Math.sin(angle) + 1) / 2) * 0.09;

          // Subtle magnetic cursor offset on desktop when nearby
          if (!isMobile && pointerRef.current.active) {
            const itemWorldX = centerX + x;
            const itemWorldY = centerY + y;
            const dx = pointerRef.current.x - itemWorldX;
            const dy = pointerRef.current.y - itemWorldY;
            const dist = Math.hypot(dx, dy);
            if (dist < 180 && dist > 1) {
              const pull = (1 - dist / 180) * (idx % 2 === 0 ? 11 : -9);
              x += (dx / dist) * pull;
              y += (dy / dist) * pull;
            }
          }

          const isHovered = hoveredIdxRef.current === idx;
          const finalScale = isHovered ? 1.1 : depthScale;

          el.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}px), calc(-50% + ${y.toFixed(2)}px), 0) scale(${finalScale.toFixed(3)})`;
          el.style.zIndex = isHovered ? '28' : String(Math.round(10 + ((Math.sin(angle) + 1) / 2) * 8));
        });
      }

      rafId = window.requestAnimationFrame(updatePositions);
    };

    rafId = window.requestAnimationFrame(updatePositions);

    const handlePointerMove = (e: PointerEvent) => {
      pointerRef.current = { x: e.clientX, y: e.clientY, active: true };
      if (glowRef.current) {
        const xPct = (e.clientX / window.innerWidth) * 100;
        const yPct = (e.clientY / window.innerHeight) * 100;
        const hueShift = Math.round((e.clientX / window.innerWidth) * 40);
        glowRef.current.style.background = `radial-gradient(540px circle at ${xPct}% ${yPct}%, rgba(${Math.round(
          201 + hueShift * 0.4
        )}, ${Math.round(154 + hueShift * 0.3)}, ${59 + hueShift}, 0.32), rgba(151, 168, 196, 0.18) 48%, transparent 74%)`;
      }
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <main className="relative flex-1 w-full max-w-[1440px] mx-auto px-4 md:px-8 flex items-center justify-center overflow-hidden">
      {/* Interactive Cursor Radial Glow */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(520px circle at 50% 48%, rgba(201, 154, 59, 0.28), rgba(151, 168, 196, 0.18) 45%, transparent 72%)',
        }}
      />

      {/* Orbital Stage */}
      <div
        ref={stageRef}
        className="relative w-full min-h-[540px] h-[calc(100vh-170px)] md:min-h-[640px] md:max-h-[780px] flex items-center justify-center select-none"
      >
        {/* Subtle Architectural Circular Orbital Guides */}
        <div
          ref={innerRingRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20"
        />
        <div
          ref={outerRingRef}
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/15"
        />

        {/* Soft Centerpiece Chrome D Monogram */}
        {/* <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-25">
          <img
            src={MONOGRAM_LOGO_URL}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="w-48 md:w-72 h-auto object-contain product-cutout"
          />
        </div> */}

        {/* Center Hero Piece: Obsidian Wool Suit */}
        <button
          type="button"
          onClick={() => onSelectProduct(centerProduct)}
          onMouseEnter={() => {
            setHoveredId(centerProduct.id);
          }}
          onMouseLeave={() => {
            setHoveredId(null);
          }}
          aria-label={`Inspect ${centerProduct.title} (${formatPrice(centerProduct.priceNgn, currency)})`}
          className="group relative z-20 animate-center-float flex flex-col items-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded-3xl"
        >
          <div className="relative w-44 h-44 sm:w-52 sm:h-52 lg:w-64 lg:h-64 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
            <ProductImage
              src={centerProduct.imageUrl}
              alt={centerProduct.title}
              className="w-40 h-40 sm:w-48 sm:h-48 lg:w-56 lg:h-56 object-contain"
            />
          </div>
          <div
            className={`mt-1 transition-all duration-150 rounded-full bg-light-surface-container-lowest/90 backdrop-blur-md px-4 py-1.5 border border-light-outline-variant/40 flex items-center gap-2.5 whitespace-nowrap shadow-xs ${
              hoveredId === centerProduct.id
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-1 pointer-events-none'
            }`}
          >
            <span className="font-label text-[11px] md:text-[12px] font-medium uppercase tracking-[0.08em] text-light-on-surface">
              {centerProduct.title}
            </span>
            <span className="font-mono text-[11px] md:text-[12px] text-light-secondary tabular-nums">
              {formatPrice(centerProduct.priceNgn, currency)}
            </span>
          </div>
        </button>

        {/* Circularly Orbiting Floating Products */}
        {ORBIT_CONFIGS.map((cfg, idx) => {
          const product = PRODUCTS.find((p) => p.id === cfg.productId);
          if (!product) return null;

          const isHovered = hoveredId === product.id;

          return (
            <button
              key={cfg.productId}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              type="button"
              onClick={() => onSelectProduct(product)}
              onMouseEnter={() => {
                hoveredIdxRef.current = idx;
                setHoveredId(product.id);
              }}
              onMouseLeave={() => {
                hoveredIdxRef.current = null;
                setHoveredId(null);
              }}
              onFocus={() => {
                hoveredIdxRef.current = idx;
                setHoveredId(product.id);
              }}
              onBlur={() => {
                hoveredIdxRef.current = null;
                setHoveredId(null);
              }}
              aria-label={`Inspect ${product.title} (${formatPrice(product.priceNgn, currency)})`}
              className={`${
                cfg.showOnMobile ? 'flex' : 'hidden md:flex'
              } group absolute left-1/2 top-1/2 flex-col items-center cursor-pointer will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded-2xl`}
              style={{
                transform: 'translate3d(-50%, -50%, 0)',
              }}
            >
              <div
                className={`${cfg.sizeClass} flex items-center justify-center transition-transform duration-300`}
              >
                <ProductImage
                  src={product.imageUrl}
                  alt={product.title}
                  className={`${cfg.imgClass} object-contain`}
                />
              </div>

              <div
                className={`absolute -bottom-5 left-1/2 -translate-x-1/2 transition-all duration-150 rounded-full bg-light-surface-container-lowest/92 backdrop-blur-md px-3.5 py-1 border border-light-outline-variant/40 flex items-center gap-2 whitespace-nowrap shadow-xs ${
                  isHovered
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-1 pointer-events-none'
                }`}
              >
                <span className="font-label text-[11px] font-medium uppercase tracking-[0.08em] text-light-on-surface">
                  {product.shortTitle}
                </span>
                <span className="font-mono text-[11px] text-light-secondary tabular-nums">
                  {formatPrice(product.priceNgn, currency)}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </main>
  );
}
