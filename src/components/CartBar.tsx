import { ChevronRight, ShoppingBag } from 'lucide-react';
import { formatINR } from '../utils/cart';

interface CartBarProps {
  itemCount: number;
  subtotal: number;
  isHidden?: boolean;
  onOpen: () => void;
}

export function CartBar({ itemCount, subtotal, isHidden = false, onOpen }: CartBarProps) {
  if (itemCount === 0 || isHidden) {
    return null;
  }

  const itemWord = itemCount === 1 ? 'item' : 'items';

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-3 z-40 flex justify-center px-3 sm:bottom-5 sm:px-6">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`View order summary: ${itemCount} ${itemWord}, total ${formatINR(subtotal)}`}
        className="pointer-events-auto flex h-13 w-full max-w-md items-center justify-between gap-4 rounded-2xl bg-[#1B4332] px-4 text-[#FAF6F0] shadow-[0_14px_32px_-8px_rgba(27,67,50,0.45)] transition-transform duration-150 hover:bg-[#143326] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] sm:h-14 sm:px-5"
      >
        <div className="flex min-w-0 items-center gap-3">
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FAF6F0]/15">
            <ShoppingBag className="h-4 w-4" strokeWidth={2} />
          </span>
          <div className="flex items-center gap-2 text-sm font-semibold">
            <span className="tabular-nums">
              {itemCount} {itemCount === 1 ? 'item' : 'items'}
            </span>
            <span className="text-[#FAF6F0]/45" aria-hidden="true">·</span>
            <span className="tabular-nums">{formatINR(subtotal)}</span>
          </div>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold sm:text-sm">
          <span>View Order</span>
          <ChevronRight className="h-4 w-4" strokeWidth={2.5} />
        </span>
      </button>
    </div>
  );
}
