import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { CAFE_INFO } from '../data/menu';

interface NavbarProps {
  whatsappUrl: string;
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: 'Menu', href: '#menu' },
  { label: 'About', href: '#about' },
  { label: 'Timings', href: '#timings' },
  { label: 'Location', href: '#location' },
];

export function Navbar({ whatsappUrl, cartCount, onOpenCart }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4DACE] bg-[#FAF6F0]/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:h-16 sm:gap-8 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight text-[#2C1A12] transition-colors hover:text-[#1B4332] sm:text-2xl"
        >
          {CAFE_INFO.name}
        </a>

        {/* Zone 2: Clean single-line text nav links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-[#654E42] underline-offset-4 transition-colors hover:text-[#2C1A12] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4332]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (+ mobile menu toggle on small screens) */}
        <div className="flex shrink-0 items-center gap-2">
          {cartCount > 0 ? (
            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#1B4332] px-4 py-2 text-xs font-semibold text-[#FAF6F0] transition-colors hover:bg-[#143326] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] sm:px-5 sm:text-sm"
            >
              <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={2} />
              <span className="hidden sm:inline">Order on WhatsApp</span>
              <span className="sm:hidden">Order</span>
              <span className="tabular-nums opacity-90">({cartCount})</span>
            </button>
          ) : (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#1B4332] px-4 py-2 text-xs font-semibold text-[#FAF6F0] transition-colors hover:bg-[#143326] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] sm:px-5 sm:text-sm"
            >
              <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={2} />
              <span className="hidden sm:inline">Order on WhatsApp</span>
              <span className="sm:hidden">WhatsApp</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-full border border-[#E4DACE] text-[#2C1A12] transition-colors hover:bg-[#F2EBE0] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#E4DACE] bg-[#FAF6F0] px-4 py-3 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-[#2C1A12] transition-colors hover:bg-[#F2EBE0]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
