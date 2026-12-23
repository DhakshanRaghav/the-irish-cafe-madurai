import { useEffect } from 'react';
import { MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react';
import {
  buildWhatsAppOrderUrl,
  formatCartItemLabel,
  formatINR,
  getCartTotals,
  type CartItem,
} from '../utils/cart';
import { DietaryMark } from './DietaryMark';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  note: string;
  onNoteChange: (value: string) => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onClear: () => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  cart,
  note,
  onNoteChange,
  onUpdateQty,
  onRemove,
  onClear,
}: CartDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const { itemCount, subtotal } = getCartTotals(cart);
  const whatsappUrl = buildWhatsAppOrderUrl(cart, note);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-end sm:items-stretch"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close order summary"
        className="fixed inset-0 bg-[#2C1A12]/45 backdrop-blur-[2px] transition-opacity"
      />

      {/* Panel: bottom sheet on mobile, right drawer on desktop */}
      <div className="relative z-10 flex max-h-[88vh] w-full flex-col rounded-t-3xl bg-[#FAF6F0] shadow-2xl sm:h-full sm:max-h-full sm:max-w-md sm:rounded-none sm:rounded-l-3xl">
        {/* Mobile Handle */}
        <div className="mx-auto mt-2.5 h-1.5 w-10 rounded-full bg-[#D9CCB9] sm:hidden" aria-hidden="true" />

        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E4DACE] px-5 py-4 sm:px-6">
          <div>
            <h2
              id="cart-drawer-title"
              className="font-display text-xl font-semibold text-[#2C1A12]"
            >
              Your Order
            </h2>
            <p className="text-xs text-[#654E42] tabular-nums">
              {itemCount} {itemCount === 1 ? 'item' : 'items'} selected
            </p>
          </div>

          <div className="flex items-center gap-2">
            {cart.length > 0 && (
              <button
                type="button"
                onClick={onClear}
                className="min-h-[36px] rounded-full px-3 text-xs font-medium text-[#B86B43] transition-colors hover:bg-[#F7ECE4]"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close order drawer"
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-full border border-[#E4DACE] bg-white text-[#2C1A12] transition-colors hover:bg-[#F2EBE0]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 sm:px-6">
          {cart.length === 0 ? (
            <div className="flex h-full min-h-[200px] flex-col items-center justify-center text-center">
              <p className="font-display text-lg font-medium text-[#2C1A12]">
                Your tray is empty
              </p>
              <p className="mt-1.5 max-w-xs text-sm text-[#654E42]">
                Add pizzas, burgers, pastas, or coffee from the menu to build your WhatsApp order.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#1B4332] px-6 text-sm font-semibold text-[#FAF6F0] hover:bg-[#143326]"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <ul className="divide-y divide-[#E4DACE]">
                {cart.map((entry) => (
                  <li key={entry.key} className="flex flex-col gap-2.5 py-3.5 first:pt-0">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-start gap-2">
                        <span className="mt-1 shrink-0">
                          <DietaryMark dietary={entry.dietary} size="sm" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold leading-snug text-[#2C1A12]">
                            {entry.name}
                          </p>
                          {(entry.variantLabel || entry.option) && (
                            <p className="mt-0.5 text-xs text-[#654E42]">
                              {[entry.variantLabel, entry.option].filter(Boolean).join(' · ')}
                            </p>
                          )}
                        </div>
                      </div>

                      <span className="shrink-0 whitespace-nowrap text-sm font-semibold tabular-nums text-[#2C1A12]">
                        {formatINR(entry.price * entry.quantity)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xs tabular-nums text-[#654E42]">
                        {formatINR(entry.price)} each
                      </span>

                      <div className="flex items-center gap-2">
                        <div className="inline-flex items-center overflow-hidden rounded-full border border-[#E4DACE] bg-white">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(entry.key, -1)}
                            aria-label={`Decrease quantity of ${formatCartItemLabel(entry)}`}
                            className="inline-flex min-h-[34px] min-w-[34px] items-center justify-center text-[#2C1A12] hover:bg-[#F2EBE0]"
                          >
                            <Minus className="h-3.5 w-3.5" strokeWidth={2.5} />
                          </button>
                          <span className="min-w-[26px] text-center text-xs font-semibold tabular-nums text-[#2C1A12]">
                            {entry.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(entry.key, 1)}
                            aria-label={`Increase quantity of ${formatCartItemLabel(entry)}`}
                            className="inline-flex min-h-[34px] min-w-[34px] items-center justify-center text-[#2C1A12] hover:bg-[#F2EBE0]"
                          >
                            <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemove(entry.key)}
                          aria-label={`Remove ${formatCartItemLabel(entry)}`}
                          className="inline-flex min-h-[34px] min-w-[34px] items-center justify-center rounded-full text-[#8A7366] transition-colors hover:bg-[#F7ECE4] hover:text-[#B91C1C]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Optional Order Note */}
              <div className="pt-2">
                <label
                  htmlFor="order-note"
                  className="mb-1.5 block text-xs font-medium text-[#654E42]"
                >
                  Order note or pickup time (optional)
                </label>
                <textarea
                  id="order-note"
                  rows={2}
                  value={note}
                  onChange={(e) => onNoteChange(e.target.value)}
                  placeholder="E.g., Dine-in / takeaway in 25 mins, extra spicy..."
                  className="w-full rounded-xl border border-[#E4DACE] bg-white px-3.5 py-2.5 text-sm text-[#2C1A12] placeholder:text-[#8A7366] focus:border-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/15"
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-[#E4DACE] bg-white px-5 py-4 sm:px-6 sm:rounded-bl-3xl">
            <div className="mb-3.5 flex items-baseline justify-between">
              <span className="text-sm font-medium text-[#654E42]">Order Total</span>
              <span className="font-display text-2xl font-semibold tabular-nums text-[#2C1A12]">
                {formatINR(subtotal)}
              </span>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#1B4332] px-6 text-sm font-semibold text-[#FAF6F0] transition-colors hover:bg-[#143326] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={2} />
              <span>Send Order on WhatsApp</span>
            </a>

            <p className="mt-2.5 text-center text-[11px] text-[#654E42]">
              Opens WhatsApp with your itemized order ready to send.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
