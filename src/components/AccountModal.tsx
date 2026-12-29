import { useEffect } from 'react';
import { X } from 'lucide-react';
import { formatPrice } from '../data/products';
import type { CurrencyCode, OrderRecord } from '../types/store';

interface AccountModalProps {
  open: boolean;
  orders: OrderRecord[];
  currency: CurrencyCode;
  onClose: () => void;
  onShopAll: () => void;
}

export function AccountModal({
  open,
  orders,
  currency,
  onClose,
  onShopAll,
}: AccountModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-modal-title"
    >
      <div
        className="absolute inset-0 bg-light-primary/30 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-lg rounded-3xl bg-light-surface-container-lowest/92 backdrop-blur-2xl border border-light-surface-bright/65 p-6 md:p-8 text-light-on-surface shadow-xl animate-panel-enter">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2
              id="account-modal-title"
              className="font-display text-[26px] text-light-on-surface font-medium leading-tight"
            >
              Client Ledger
            </h2>
            <p className="font-body text-[12px] text-light-on-surface-variant">
              Local guest profile & recent orders
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close account panel"
            className="w-9 h-9 rounded-full bg-light-surface-container flex items-center justify-center hover:bg-light-surface-container-high cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {orders.length === 0 ? (
          <div className="py-8 text-center flex flex-col items-center gap-3 border-t border-light-outline-variant/40">
            <p className="font-body text-[14px] text-light-on-surface-variant">
              No orders placed yet in this session.
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onShopAll();
              }}
              className="rounded-full bg-light-primary text-light-on-primary px-6 py-2.5 font-label text-[12px] uppercase tracking-[0.1em] cursor-pointer"
            >
              Browse Collection
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-3 max-h-[55vh] overflow-y-auto border-t border-light-outline-variant/40 pt-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="rounded-2xl bg-light-surface-container-low/80 border border-light-outline-variant/30 p-4 flex flex-col gap-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[12px] font-medium text-light-on-surface tabular-nums">
                    Order #{order.id}
                  </span>
                  <span className="font-mono text-[12px] text-light-secondary tabular-nums">
                    {formatPrice(order.totalNgn, currency, true)}
                  </span>
                </div>
                <p className="font-body text-[12px] text-light-on-surface-variant">
                  {order.dateLabel} · {order.items.reduce((s, i) => s + i.quantity, 0)} pieces ·{' '}
                  {order.paymentMethod}
                </p>
                <p className="font-body text-[12px] text-light-on-surface/80 truncate">
                  {order.address}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
