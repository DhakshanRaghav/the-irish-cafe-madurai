import test from 'node:test';
import assert from 'node:assert/strict';
import { MENU_CATEGORIES, MENU_ITEMS, CAFE_INFO } from '../data/menu';
import {
  addToCart,
  buildWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
  filterMenuItems,
  formatINR,
  getCartTotals,
  removeCartItem,
  updateCartItemQuantity,
  type CartItem,
} from './cart';

test('menu data contains all 8 categories, 88 unique items, and valid prices', () => {
  assert.equal(MENU_CATEGORIES.length, 8);
  assert.equal(MENU_ITEMS.length, 88);

  const ids = new Set(MENU_ITEMS.map((item) => item.id));
  const names = new Set(MENU_ITEMS.map((item) => item.name.toLowerCase()));
  assert.equal(ids.size, MENU_ITEMS.length, 'Menu item IDs must be unique');
  assert.equal(names.size, MENU_ITEMS.length, 'Menu item names must be unique');

  const categoryIds = new Set(MENU_CATEGORIES.map((c) => c.id));
  for (const item of MENU_ITEMS) {
    assert.ok(categoryIds.has(item.category), `Unknown category for ${item.name}`);
    assert.ok(item.price > 0, `Price must be positive for ${item.name}`);
  }
});

test('filterMenuItems handles category, dietary, custom DIY pizza, and search', () => {
  const vegPizzas = filterMenuItems(MENU_ITEMS, 'pizza', 'Veg');
  assert.ok(vegPizzas.every((i) => i.category === 'pizza'));
  assert.ok(vegPizzas.every((i) => i.dietary === 'Veg' || i.dietary === 'Custom'));
  assert.ok(vegPizzas.some((i) => i.id === 'piz-diy-12'));
  assert.ok(!vegPizzas.some((i) => i.id === 'piz-bbq-chicken'));

  const nonVegPizzas = filterMenuItems(MENU_ITEMS, 'pizza', 'Non-Veg');
  assert.ok(nonVegPizzas.every((i) => i.dietary === 'Non-Veg' || i.dietary === 'Custom'));
  assert.ok(nonVegPizzas.some((i) => i.id === 'piz-diy-12'));
  assert.ok(!nonVegPizzas.some((i) => i.id === 'piz-classic-margherita'));

  const brownieSearch = filterMenuItems(MENU_ITEMS, 'all', 'All', 'brownie');
  assert.equal(brownieSearch.length, 1);
  assert.equal(brownieSearch[0].name, 'Fudgy Brownie');
});

test('cart handles variants, options, quantity updates, and removal', () => {
  const loadedPotatoes = MENU_ITEMS.find((i) => i.id === 'app-loaded-potatoes-meat')!;
  const margherita = MENU_ITEMS.find((i) => i.id === 'piz-classic-margherita')!;

  let cart: CartItem[] = [];
  cart = addToCart(cart, margherita);
  cart = addToCart(cart, margherita);
  cart = addToCart(cart, loadedPotatoes, loadedPotatoes.variants![0]); // Chicken 270
  cart = addToCart(cart, loadedPotatoes, loadedPotatoes.variants![1]); // Lamb 290

  assert.equal(cart.length, 3);
  assert.deepEqual(getCartTotals(cart), { itemCount: 4, subtotal: 340 * 2 + 270 + 290 });

  cart = updateCartItemQuantity(cart, cart[0].key, -1);
  assert.equal(cart[0].quantity, 1);

  cart = updateCartItemQuantity(cart, cart[0].key, -1);
  assert.equal(cart.length, 2);

  cart = removeCartItem(cart, cart[0].key);
  assert.equal(cart.length, 1);
  assert.deepEqual(getCartTotals(cart), { itemCount: 1, subtotal: 290 });
});

test('WhatsApp order URL encodes itemized summary and total in rupees', () => {
  const margherita = MENU_ITEMS.find((i) => i.id === 'piz-classic-margherita')!;
  const diy = MENU_ITEMS.find((i) => i.id === 'piz-diy-12')!;
  const wings = MENU_ITEMS.find((i) => i.id === 'app-chicken-wings')!;

  let cart: CartItem[] = [];
  cart = addToCart(cart, margherita);
  cart = addToCart(cart, diy, diy.variants![1]); // Non-Veg 550
  cart = addToCart(cart, wings, undefined, 'BBQ sauce'); // 210

  const message = buildWhatsAppOrderMessage(cart, 'No ice on drinks please');
  assert.match(message, /Classic Margherita x 1 = ₹340/);
  assert.match(message, /12" DIY Pizza \(Non-Veg\) x 1 = ₹550/);
  assert.match(message, /Chicken Wings \(BBQ sauce\) x 1 = ₹210/);
  assert.match(message, /Items: 3/);
  assert.match(message, /Total: ₹1,100/);
  assert.match(message, /Note: No ice on drinks please/);

  const url = buildWhatsAppOrderUrl(cart, 'No ice on drinks please');
  assert.ok(url.startsWith(`https://wa.me/${CAFE_INFO.whatsappNumber}?text=`));
  assert.equal(formatINR(1100), '₹1,100');
});
