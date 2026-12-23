import { useEffect, useMemo, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CartBar } from './components/CartBar';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LocationSection } from './components/LocationSection';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import type { MenuItem, MenuVariant } from './data/menu';
import {
  addToCart,
  buildWhatsAppOrderUrl,
  getCartTotals,
  removeCartItem,
  updateCartItemQuantity,
  type CartItem,
  type CategoryFilter,
  type DietaryFilter,
} from './utils/cart';

const CART_STORAGE_KEY = 'the-irish-cafe-cart-v1';

function loadSavedCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');
  const [dietaryFilter, setDietaryFilter] = useState<DietaryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>(loadSavedCart);
  const [orderNote, setOrderNote] = useState('');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota or private mode failures
    }
  }, [cart]);

  const { itemCount, subtotal } = useMemo(() => getCartTotals(cart), [cart]);
  const whatsappUrl = useMemo(
    () => buildWhatsAppOrderUrl(cart, orderNote),
    [cart, orderNote]
  );

  const handleAdd = (item: MenuItem, variant?: MenuVariant, option?: string) => {
    setCart((prev) => addToCart(prev, item, variant, option));
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) => updateCartItemQuantity(prev, key, delta));
  };

  const handleRemove = (key: string) => {
    setCart((prev) => removeCartItem(prev, key));
  };

  const handleClear = () => {
    setCart([]);
    setOrderNote('');
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#2C1A12]">
      <Navbar
        whatsappUrl={whatsappUrl}
        cartCount={itemCount}
        onOpenCart={() => setIsDrawerOpen(true)}
      />

      <main>
        <Hero
          whatsappUrl={whatsappUrl}
          hasCartItems={itemCount > 0}
          onOpenCart={() => setIsDrawerOpen(true)}
        />

        <MenuSection
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          dietaryFilter={dietaryFilter}
          onSelectDietary={setDietaryFilter}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          cart={cart}
          onAdd={handleAdd}
          onUpdateQty={handleUpdateQty}
        />

        <AboutSection />

        <LocationSection />
      </main>

      <Footer hasCartBar={itemCount > 0} />

      <CartBar
        itemCount={itemCount}
        subtotal={subtotal}
        isHidden={isDrawerOpen}
        onOpen={() => setIsDrawerOpen(true)}
      />

      <CartDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        cart={cart}
        note={orderNote}
        onNoteChange={setOrderNote}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onClear={handleClear}
      />
    </div>
  );
}
