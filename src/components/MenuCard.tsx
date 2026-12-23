import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import type { MenuItem, MenuVariant } from '../data/menu';
import { buildCartKey, formatINR, type CartItem } from '../utils/cart';
import { DietaryMark } from './DietaryMark';

interface MenuCardProps {
  item: MenuItem;
  cart: CartItem[];
  onAdd: (item: MenuItem, variant?: MenuVariant, option?: string) => void;
  onUpdateQty: (key: string, delta: number) => void;
}

export function MenuCard({ item, cart, onAdd, onUpdateQty }: MenuCardProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string | undefined>(
    item.variants?.[0]?.id
  );
  const [selectedOption, setSelectedOption] = useState<string | undefined>(item.options?.[0]);

  const activeVariant = item.variants?.find((v) => v.id === selectedVariantId) ?? item.variants?.[0];
  const displayPrice = activeVariant ? activeVariant.price : item.price;
  const activeKey = buildCartKey(item.id, activeVariant?.id, selectedOption);
  const existingEntry = cart.find((entry) => entry.key === activeKey);

  return (
    <article className="group flex h-full flex-col justify-between rounded-2xl border border-[#E4DACE] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D3C4B1] hover:shadow-[0_10px_28px_-14px_rgba(44,26,18,0.18)]">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-2.5">
            <span className="mt-1 shrink-0">
              <DietaryMark dietary={activeVariant?.dietary ?? item.dietary} size="sm" />
            </span>
            <h3 className="font-display text-[1.075rem] font-semibold leading-snug text-[#2C1A12]">
              {item.name}
            </h3>
          </div>

          <span className="shrink-0 whitespace-nowrap font-sans text-base font-semibold tabular-nums text-[#1B4332]">
            {formatINR(displayPrice)}
          </span>
        </div>

        {item.description && (
          <p className="mt-2.5 text-sm leading-relaxed text-[#654E42]">{item.description}</p>
        )}

        {item.note && (
          <p className="mt-2 text-xs font-medium text-[#B86B43]">{item.note}</p>
        )}

        {/* Variant selector (e.g., Chicken/Lamb or Veg/Non-Veg DIY) */}
        {item.variants && item.variants.length > 0 && (
          <div className="mt-3.5">
            <p className="mb-1.5 text-xs font-medium text-[#654E42]">Choose option</p>
            <div className="flex flex-wrap gap-1.5">
              {item.variants.map((variant) => {
                const isSelected = variant.id === activeVariant?.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariantId(variant.id)}
                    aria-pressed={isSelected}
                    className={`inline-flex min-h-[34px] items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                      isSelected
                        ? 'border-[#1B4332] bg-[#EAF1ED] text-[#1B4332]'
                        : 'border-[#E4DACE] bg-[#FAF6F0] text-[#654E42] hover:border-[#CBBBA8] hover:text-[#2C1A12]'
                    }`}
                  >
                    {variant.dietary && <DietaryMark dietary={variant.dietary} size="sm" />}
                    <span>{variant.label}</span>
                    <span className="tabular-nums opacity-80">{formatINR(variant.price)}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Flavor / Style / Sauce selector */}
        {item.options && item.options.length > 0 && (
          <div className="mt-3.5">
            <p className="mb-1.5 text-xs font-medium text-[#654E42]">
              {item.optionLabel ?? 'Preference'}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {item.options.map((opt) => {
                const isSelected = opt === selectedOption;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSelectedOption(opt)}
                    aria-pressed={isSelected}
                    className={`inline-flex min-h-[32px] items-center whitespace-nowrap rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                      isSelected
                        ? 'border-[#B86B43] bg-[#F7ECE4] text-[#2C1A12]'
                        : 'border-[#E4DACE] bg-[#FAF6F0] text-[#654E42] hover:border-[#CBBBA8] hover:text-[#2C1A12]'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Action Footer */}
      <div className="mt-4 flex items-center justify-between border-t border-[#F0E8DC] pt-3.5">
        <span className="text-xs text-[#654E42]">
          {item.dietary === 'Custom'
            ? activeVariant?.label === 'Veg'
              ? 'Veg custom'
              : 'Non-Veg custom'
            : item.dietary}
        </span>

        {existingEntry ? (
          <div
            className="inline-flex items-center overflow-hidden rounded-full border border-[#1B4332] bg-[#EAF1ED]"
            role="group"
            aria-label={`Quantity for ${item.name}`}
          >
            <button
              type="button"
              onClick={() => onUpdateQty(activeKey, -1)}
              aria-label={`Decrease quantity of ${item.name}`}
              className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center text-[#1B4332] transition-colors hover:bg-[#1B4332] hover:text-[#FAF6F0]"
            >
              <Minus className="h-3.5 w-3.5" strokeWidth={2.5} />
            </button>
            <span className="min-w-[28px] text-center text-sm font-semibold tabular-nums text-[#1B4332]">
              {existingEntry.quantity}
            </span>
            <button
              type="button"
              onClick={() => onUpdateQty(activeKey, 1)}
              aria-label={`Increase quantity of ${item.name}`}
              className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center text-[#1B4332] transition-colors hover:bg-[#1B4332] hover:text-[#FAF6F0]"
            >
              <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => onAdd(item, activeVariant, selectedOption)}
            aria-label={`Add ${item.name}${activeVariant ? ` (${activeVariant.label})` : ''} to order`}
            className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#FAF6F0] px-4 py-1.5 text-xs font-semibold text-[#1B4332] ring-1 ring-[#1B4332]/25 transition-colors hover:bg-[#1B4332] hover:text-[#FAF6F0] hover:ring-[#1B4332] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
            <span>Add to Order</span>
          </button>
        )}
      </div>
    </article>
  );
}
