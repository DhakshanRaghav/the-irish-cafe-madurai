import { Search, X } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuItem,
  type MenuVariant,
} from '../data/menu';
import {
  filterMenuItems,
  type CartItem,
  type CategoryFilter,
  type DietaryFilter,
} from '../utils/cart';
import { DietaryMark } from './DietaryMark';
import { MenuCard } from './MenuCard';
import { SafeImage } from './SafeImage';

interface MenuSectionProps {
  selectedCategory: CategoryFilter;
  onSelectCategory: (category: CategoryFilter) => void;
  dietaryFilter: DietaryFilter;
  onSelectDietary: (dietary: DietaryFilter) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  cart: CartItem[];
  onAdd: (item: MenuItem, variant?: MenuVariant, option?: string) => void;
  onUpdateQty: (key: string, delta: number) => void;
}

const DIETARY_OPTIONS: { value: DietaryFilter; label: string }[] = [
  { value: 'All', label: 'All' },
  { value: 'Veg', label: 'Veg' },
  { value: 'Non-Veg', label: 'Non-Veg' },
];

export function MenuSection({
  selectedCategory,
  onSelectCategory,
  dietaryFilter,
  onSelectDietary,
  searchQuery,
  onSearchChange,
  cart,
  onAdd,
  onUpdateQty,
}: MenuSectionProps) {
  const filteredItems = filterMenuItems(
    MENU_ITEMS,
    selectedCategory,
    dietaryFilter,
    searchQuery
  );

  const visibleCategories = MENU_CATEGORIES.filter((cat) =>
    filteredItems.some((item) => item.category === cat.id)
  );

  const handleResetFilters = () => {
    onSelectCategory('all');
    onSelectDietary('All');
    onSearchChange('');
  };

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="scroll-mt-16 border-t border-[#E4DACE] bg-[#F5EFE6]/70 py-14 sm:scroll-mt-20 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium text-[#B86B43]">Our Menu</p>
            <h2
              id="menu-heading"
              className="font-display mt-1 text-3xl font-semibold tracking-tight text-[#2C1A12] sm:text-4xl"
            >
              Crafted fresh from our kitchen
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#654E42] sm:text-base">
              Pick your favorites and send your itemized order straight to our WhatsApp counter.
              Showing{' '}
              <span className="font-semibold tabular-nums text-[#2C1A12]">
                {filteredItems.length}
              </span>{' '}
              {filteredItems.length === 1 ? 'dish' : 'dishes'}.
            </p>
          </div>

          {/* Dietary Toggle + Search Controls */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {/* Veg / Non-Veg Segmented Toggle */}
            <div
              role="group"
              aria-label="Filter by dietary preference"
              className="inline-flex w-fit items-center rounded-full border border-[#E4DACE] bg-white p-1"
            >
              {DIETARY_OPTIONS.map((opt) => {
                const active = dietaryFilter === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onSelectDietary(opt.value)}
                    className={`inline-flex min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-[#1B4332] text-[#FAF6F0]'
                        : 'text-[#654E42] hover:text-[#2C1A12]'
                    }`}
                  >
                    {opt.value !== 'All' && <DietaryMark dietary={opt.value} size="sm" />}
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Quiet Search Box */}
            <div className="relative w-full sm:w-56">
              <label htmlFor="menu-search" className="sr-only">
                Search dishes
              </label>
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#654E42]"
                aria-hidden="true"
              />
              <input
                id="menu-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search dishes..."
                className="min-h-[44px] w-full rounded-full border border-[#E4DACE] bg-white pl-10 pr-9 text-sm text-[#2C1A12] placeholder:text-[#8A7366] focus:border-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/15"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[#654E42] hover:bg-[#F2EBE0] hover:text-[#2C1A12]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Category Filter Tabs (horizontally scrollable on mobile, zero page overflow) */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="no-scrollbar -mx-4 mt-7 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => onSelectCategory('all')}
            className={`inline-flex min-h-[40px] shrink-0 items-center whitespace-nowrap rounded-full border px-4 text-sm font-medium transition-colors ${
              selectedCategory === 'all'
                ? 'border-[#1B4332] bg-[#1B4332] text-[#FAF6F0]'
                : 'border-[#E4DACE] bg-white text-[#654E42] hover:border-[#CBBBA8] hover:text-[#2C1A12]'
            }`}
          >
            All
          </button>

          {MENU_CATEGORIES.map((category) => {
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(category.id)}
                className={`inline-flex min-h-[40px] shrink-0 items-center whitespace-nowrap rounded-full border px-4 text-sm font-medium transition-colors ${
                  active
                    ? 'border-[#1B4332] bg-[#1B4332] text-[#FAF6F0]'
                    : 'border-[#E4DACE] bg-white text-[#654E42] hover:border-[#CBBBA8] hover:text-[#2C1A12]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Menu Groups */}
        {visibleCategories.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-[#E4DACE] bg-white px-6 py-12 text-center">
            <h3 className="font-display text-xl font-semibold text-[#2C1A12]">
              No matching dishes found
            </h3>
            <p className="mt-2 text-sm text-[#654E42]">
              Try clearing your search or switching back to all categories and dietary options.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#1B4332] px-6 text-sm font-semibold text-[#FAF6F0] transition-colors hover:bg-[#143326]"
            >
              Show Full Menu
            </button>
          </div>
        ) : (
          <div className="mt-10 space-y-14">
            {visibleCategories.map((category) => {
              const itemsInCategory = filteredItems.filter(
                (item) => item.category === category.id
              );

              return (
                <div key={category.id} className="space-y-6">
                  {/* Optional Category Editorial Banner */}
                  {category.bannerImage && !searchQuery && (
                    <div className="relative overflow-hidden rounded-3xl bg-[#2C1A12]">
                      <div className="aspect-[16/9] max-h-[260px] w-full sm:aspect-[21/7]">
                        <SafeImage
                          src={category.bannerImage}
                          alt={category.bannerAlt ?? category.label}
                          fallbackLabel={category.label}
                          loading="lazy"
                          className="h-full w-full object-cover object-[center_45%]"
                        />
                      </div>
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#2C1A12]/80 via-[#2C1A12]/35 to-transparent"
                        aria-hidden="true"
                      />
                      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                        <div className="flex items-end justify-between gap-4">
                          <div>
                            <h3 className="font-display text-2xl font-semibold text-[#FAF6F0] sm:text-3xl">
                              {category.label}
                            </h3>
                            <p className="mt-1 max-w-xl text-xs text-[#FAF6F0]/85 sm:text-sm">
                              {category.subtitle}
                            </p>
                          </div>
                          <span className="hidden shrink-0 whitespace-nowrap text-xs font-medium tabular-nums text-[#FAF6F0]/90 sm:inline">
                            {itemsInCategory.length} items
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Clean Text Heading (when no banner image or searching) */}
                  {(!category.bannerImage || searchQuery) && (
                    <div className="flex items-baseline justify-between gap-4 border-b border-[#E4DACE] pb-3">
                      <div>
                        <h3 className="font-display text-2xl font-semibold text-[#2C1A12]">
                          {category.label}
                        </h3>
                        <p className="mt-1 text-sm text-[#654E42]">{category.subtitle}</p>
                      </div>
                      <span className="shrink-0 whitespace-nowrap text-xs font-medium tabular-nums text-[#654E42]">
                        {itemsInCategory.length}{' '}
                        {itemsInCategory.length === 1 ? 'item' : 'items'}
                      </span>
                    </div>
                  )}

                  {/* Responsive Card Grid */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
                    {itemsInCategory.map((item) => (
                      <MenuCard
                        key={item.id}
                        item={item}
                        cart={cart}
                        onAdd={onAdd}
                        onUpdateQty={onUpdateQty}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
