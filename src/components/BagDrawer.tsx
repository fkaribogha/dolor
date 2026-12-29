import { useEffect, useState } from 'react';
import { X, Plus, Minus, Trash2, CheckCircle2, ArrowLeft } from 'lucide-react';
import { formatPrice } from '../data/products';
import { ProductImage } from './ProductImage';
import type { CartItem, CurrencyCode, OrderRecord } from '../types/store';

interface BagDrawerProps {
  open: boolean;
  items: CartItem[];
  currency: CurrencyCode;
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onPlaceOrder: (order: Omit<OrderRecord, 'id' | 'dateLabel'>) => OrderRecord;
  onExploreShop: () => void;
}

export function BagDrawer({
  open,
  items,
  currency,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
  onExploreShop,
}: BagDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Card / Bank Transfer');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  useEffect(() => {
    if (open && step === 'confirmed') {
      // Keep confirmed view until closed, reset when reopened fresh later
    } else if (!open) {
      const t = window.setTimeout(() => {
        setStep('bag');
        setFormError('');
      }, 200);
      return () => window.clearTimeout(t);
    }
  }, [open, step]);

  if (!open) return null;

  const subtotalNgn = items.reduce((sum, item) => sum + item.priceNgn * item.quantity, 0);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !email.trim() || !address.trim()) {
      setFormError('Please enter your name, email, and delivery address.');
      return;
    }
    setFormError('');
    const order = onPlaceOrder({
      customerName: customerName.trim(),
      email: email.trim(),
      address: address.trim(),
      paymentMethod,
      currency,
      items: [...items],
      totalNgn: subtotalNgn,
    });
    setConfirmedOrder(order);
    setStep('confirmed');
    setCustomerName('');
    setEmail('');
    setAddress('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end p-2 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bag-drawer-title"
    >
      <div
        className="absolute inset-0 bg-light-primary/28 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 h-full max-w-md w-full rounded-3xl bg-light-surface-container-lowest/90 backdrop-blur-2xl border border-light-surface-bright/65 p-6 md:p-7 text-light-on-surface flex flex-col justify-between shadow-xl animate-panel-enter">
        {/* Header */}
        <header className="flex items-center justify-between mb-6 shrink-0">
          <div className="flex items-center gap-2">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="Back to bag"
                className="w-8 h-8 rounded-full bg-light-surface-container flex items-center justify-center hover:bg-light-surface-container-high cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
            <h2
              id="bag-drawer-title"
              className="font-title text-[14px] font-semibold uppercase tracking-[0.16em] text-light-on-surface"
            >
              {step === 'bag'
                ? `Bag (${items.reduce((acc, i) => acc + i.quantity, 0)})`
                : step === 'checkout'
                ? 'Checkout'
                : 'Order Confirmed'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Bag"
            className="w-9 h-9 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/45 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={1.7} aria-hidden="true" />
          </button>
        </header>

        {/* Body */}
        {step === 'confirmed' && confirmedOrder ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center gap-4 px-2">
            <CheckCircle2 className="w-12 h-12 text-light-secondary" strokeWidth={1.4} aria-hidden="true" />
            <h3 className="font-display text-[28px] text-light-on-surface font-medium">
              Thank you, {confirmedOrder.customerName.split(' ')[0]}
            </h3>
            <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-light-on-surface-variant tabular-nums">
              Order #{confirmedOrder.id} · Preparing Shipment
            </p>
            <p className="font-body text-[13px] leading-relaxed text-light-on-surface-variant max-w-xs">
              A confirmation summary for{' '}
              <span className="font-mono text-light-on-surface tabular-nums">
                {formatPrice(confirmedOrder.totalNgn, confirmedOrder.currency, true)}
              </span>{' '}
              has been saved to your local order history.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-3 rounded-full bg-light-primary text-light-on-primary px-8 py-3 font-label text-[12px] font-semibold uppercase tracking-[0.12em] cursor-pointer hover:bg-light-primary-container transition-colors"
            >
              Return to Showroom
            </button>
          </div>
        ) : step === 'checkout' ? (
          <form
            onSubmit={handleCheckoutSubmit}
            className="flex-1 flex flex-col justify-between overflow-y-auto gap-6"
          >
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="font-label text-[11px] uppercase tracking-[0.08em] text-light-on-surface-variant">
                  Full Name
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Adaeze Okafor"
                  className="w-full rounded-2xl bg-light-surface-container-lowest/90 border border-light-outline-variant/60 px-4 py-2.5 text-[14px] text-light-on-surface focus:outline-none focus:ring-1 focus:ring-light-primary"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-label text-[11px] uppercase tracking-[0.08em] text-light-on-surface-variant">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="client@example.com"
                  className="w-full rounded-2xl bg-light-surface-container-lowest/90 border border-light-outline-variant/60 px-4 py-2.5 text-[14px] text-light-on-surface focus:outline-none focus:ring-1 focus:ring-light-primary"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-label text-[11px] uppercase tracking-[0.08em] text-light-on-surface-variant">
                  Delivery Address
                </label>
                <textarea
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="14 Adeola Odeku Street, Victoria Island, Lagos"
                  className="w-full rounded-2xl bg-light-surface-container-lowest/90 border border-light-outline-variant/60 px-4 py-2.5 text-[14px] text-light-on-surface focus:outline-none focus:ring-1 focus:ring-light-primary resize-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-label text-[11px] uppercase tracking-[0.08em] text-light-on-surface-variant">
                  Payment Preference
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {['Card / Bank Transfer', 'Pay on Delivery (Lagos)'].map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`text-left rounded-2xl px-4 py-2.5 border font-body text-[13px] transition-colors cursor-pointer ${
                        paymentMethod === method
                          ? 'bg-light-primary text-light-on-primary border-light-primary'
                          : 'bg-light-surface-container-lowest/80 border-light-outline-variant/60 text-light-on-surface hover:bg-light-surface-container'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              {formError && (
                <p className="font-body text-[12px] text-light-error">{formError}</p>
              )}
            </div>

            <div className="border-t border-light-outline-variant/50 pt-4 flex flex-col gap-3 shrink-0">
              <div className="flex items-center justify-between">
                <span className="font-label text-[12px] font-semibold uppercase tracking-[0.08em]">
                  Total Due
                </span>
                <span className="font-mono text-[13px] tabular-nums">
                  {formatPrice(subtotalNgn, currency, true)}
                </span>
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-light-primary text-light-on-primary py-3.5 font-label text-[12px] font-semibold uppercase tracking-[0.12em] hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                Place Order
              </button>
            </div>
          </form>
        ) : (
          <>
            {/* Bag Items */}
            <div className="flex-1 overflow-y-auto flex flex-col gap-3 pr-1">
              {items.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center gap-4 py-12">
                  <p className="font-display text-[22px] text-light-on-surface">
                    Your bag is empty
                  </p>
                  <p className="font-body text-[13px] text-light-on-surface-variant max-w-[240px]">
                    Explore our tailoring, leather goods, and fragrances in the showroom.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onExploreShop();
                    }}
                    className="rounded-full bg-light-primary text-light-on-primary px-6 py-2.5 font-label text-[12px] uppercase tracking-[0.1em] cursor-pointer"
                  >
                    Shop All
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center gap-3.5 p-3 rounded-2xl bg-light-surface-container-lowest/75 border border-light-outline-variant/25"
                  >
                    <div className="w-20 h-20 rounded-xl bg-light-surface-container p-1.5 flex items-center justify-center shrink-0">
                      <ProductImage
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col gap-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-label text-[12px] font-medium uppercase tracking-[0.06em] text-light-on-surface leading-snug truncate">
                          {item.title}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`Remove ${item.title}`}
                          className="text-light-on-surface-variant hover:text-light-error transition-colors cursor-pointer shrink-0 p-0.5"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="font-label text-[11px] uppercase tracking-[0.04em] text-light-on-surface-variant">
                        {item.color} / {item.size}
                      </p>
                      <div className="flex items-center justify-between pt-1">
                        <div className="flex items-center gap-1 rounded-full bg-light-surface-container px-1.5 py-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            aria-label="Decrease quantity"
                            className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-light-surface-container-high cursor-pointer"
                          >
                            <Minus className="w-3 h-3" aria-hidden="true" />
                          </button>
                          <span className="font-mono text-[12px] tabular-nums w-5 text-center">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            aria-label="Increase quantity"
                            className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-light-surface-container-high cursor-pointer"
                          >
                            <Plus className="w-3 h-3" aria-hidden="true" />
                          </button>
                        </div>
                        <span className="font-mono text-[12px] text-light-on-surface tabular-nums">
                          {formatPrice(item.priceNgn * item.quantity, currency)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-light-outline-variant/50 pt-5 mt-4 flex flex-col gap-3 shrink-0">
                <div className="flex items-center justify-between">
                  <span className="font-label text-[12px] font-semibold uppercase tracking-[0.1em] text-light-on-surface">
                    Subtotal
                  </span>
                  <span className="font-mono text-[13px] text-light-on-surface tabular-nums">
                    {formatPrice(subtotalNgn, currency, true)}
                  </span>
                </div>
                <p className="font-body text-[12px] text-light-on-surface-variant">
                  Shipping and taxes calculated at checkout.
                </p>
                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="w-full rounded-full bg-light-primary text-light-on-primary py-3.5 font-label text-[12px] font-semibold uppercase tracking-[0.12em] hover:bg-light-primary-container transition-colors cursor-pointer"
                >
                  Checkout
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
