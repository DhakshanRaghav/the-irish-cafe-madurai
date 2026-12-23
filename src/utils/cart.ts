import { CAFE_INFO, type MenuCategoryId, type MenuItem, type MenuVariant } from '../data/menu';

export type DietaryFilter = 'All' | 'Veg' | 'Non-Veg';
export type CategoryFilter = 'all' | MenuCategoryId;

export interface CartItem {
  key: string;
  itemId: string;
  name: string;
  variantLabel?: string;
  option?: string;
  dietary: 'Veg' | 'Non-Veg';
  price: number;
  quantity: number;
}

export function buildCartKey(itemId: string, variantId?: string, option?: string): string {
  return [itemId, variantId ?? 'base', option ?? 'default'].join('::');
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function formatPriceRange(item: MenuItem): string {
  if (!item.variants || item.variants.length === 0) {
    return formatINR(item.price);
  }
  const prices = item.variants.map((v) => v.price);
  return prices.map(formatINR).join(' / ');
}

export function filterMenuItems(
  items: MenuItem[],
  category: CategoryFilter,
  dietary: DietaryFilter,
  searchQuery = ''
): MenuItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return items.filter((item) => {
    if (category !== 'all' && item.category !== category) {
      return false;
    }

    if (dietary !== 'All') {
      if (item.dietary !== 'Custom' && item.dietary !== dietary) {
        return false;
      }
    }

    if (normalizedQuery) {
      const haystack = [
        item.name,
        item.description ?? '',
        item.note ?? '',
        ...(item.options ?? []),
        ...(item.variants?.map((v) => v.label) ?? []),
      ]
        .join(' ')
        .toLowerCase();

      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }

    return true;
  });
}

export function addToCart(
  cart: CartItem[],
  item: MenuItem,
  variant?: MenuVariant,
  option?: string
): CartItem[] {
  const selectedVariant = variant ?? item.variants?.[0];
  const selectedOption = option ?? item.options?.[0];
  const key = buildCartKey(item.id, selectedVariant?.id, selectedOption);
  const price = selectedVariant ? selectedVariant.price : item.price;
  const dietary: 'Veg' | 'Non-Veg' =
    selectedVariant?.dietary ?? (item.dietary === 'Non-Veg' ? 'Non-Veg' : 'Veg');

  const existing = cart.find((entry) => entry.key === key);
  if (existing) {
    return cart.map((entry) =>
      entry.key === key ? { ...entry, quantity: entry.quantity + 1 } : entry
    );
  }

  return [
    ...cart,
    {
      key,
      itemId: item.id,
      name: item.name,
      variantLabel: selectedVariant?.label,
      option: selectedOption,
      dietary,
      price,
      quantity: 1,
    },
  ];
}

export function updateCartItemQuantity(
  cart: CartItem[],
  key: string,
  delta: number
): CartItem[] {
  return cart
    .map((entry) =>
      entry.key === key ? { ...entry, quantity: entry.quantity + delta } : entry
    )
    .filter((entry) => entry.quantity > 0);
}

export function removeCartItem(cart: CartItem[], key: string): CartItem[] {
  return cart.filter((entry) => entry.key !== key);
}

export function getCartTotals(cart: CartItem[]): { itemCount: number; subtotal: number } {
  return cart.reduce(
    (acc, entry) => ({
      itemCount: acc.itemCount + entry.quantity,
      subtotal: acc.subtotal + entry.price * entry.quantity,
    }),
    { itemCount: 0, subtotal: 0 }
  );
}

export function formatCartItemLabel(entry: CartItem): string {
  const details = [entry.variantLabel, entry.option].filter(Boolean).join(', ');
  return details ? `${entry.name} (${details})` : entry.name;
}

export function buildWhatsAppOrderMessage(
  cart: CartItem[],
  note = ''
): string {
  if (cart.length === 0) {
    return `Hi ${CAFE_INFO.name}! I would like to place an order.`;
  }

  const { itemCount, subtotal } = getCartTotals(cart);
  const lines = [
    `Hi ${CAFE_INFO.name}, I would like to order:`,
    '',
    ...cart.map(
      (entry, index) =>
        `${index + 1}. ${formatCartItemLabel(entry)} x ${entry.quantity} = ${formatINR(
          entry.price * entry.quantity
        )}`
    ),
    '',
    `Items: ${itemCount}`,
    `Total: ${formatINR(subtotal)}`,
  ];

  const trimmedNote = note.trim();
  if (trimmedNote) {
    lines.push('', `Note: ${trimmedNote}`);
  }

  lines.push('', `Location: ${CAFE_INFO.neighborhood}`);
  return lines.join('\n');
}

export function buildWhatsAppOrderUrl(cart: CartItem[], note = ''): string {
  const message = buildWhatsAppOrderMessage(cart, note);
  return `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
