import { ArrowDown, MessageCircle } from 'lucide-react';
import { CAFE_IMAGES, CAFE_INFO } from '../data/menu';
import { SafeImage } from './SafeImage';

interface HeroProps {
  whatsappUrl: string;
  hasCartItems: boolean;
  onOpenCart: () => void;
}

export function Hero({ whatsappUrl, hasCartItems, onOpenCart }: HeroProps) {
  return (
    <section
      id="top"
      className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12 lg:px-8 lg:pb-20 lg:pt-16"
    >
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Copy Column */}
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="mb-3 text-sm font-medium text-[#B86B43]">
            {CAFE_INFO.neighborhood}
            <span className="mx-2 text-[#CBBBA8]" aria-hidden="true">·</span>
            Wood-Fired Café
          </p>

          <h1 className="font-display text-balance text-4xl font-semibold leading-[1.1] tracking-tight text-[#2C1A12] sm:text-5xl lg:text-[3.5rem]">
            Madurai&apos;s Cozy Artisan Café
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#654E42] sm:text-lg">
            Settle into warm wooden corners in KK Nagar for stone-baked 12&quot; wood-fired pizzas,
            handmade gourmet burgers, hearty steaks, slow-simmered pastas, and signature Irish coffee.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#menu"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#1B4332] px-7 py-3 text-sm font-semibold text-[#FAF6F0] transition-colors hover:bg-[#143326] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
            >
              <span>Explore Menu</span>
              <ArrowDown className="h-4 w-4" strokeWidth={2} />
            </a>

            {hasCartItems ? (
              <button
                type="button"
                onClick={onOpenCart}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#1B4332]/30 bg-white px-7 py-3 text-sm font-semibold text-[#1B4332] transition-colors hover:border-[#1B4332] hover:bg-[#EAF1ED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={2} />
                <span>Order on WhatsApp</span>
              </button>
            ) : (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#1B4332]/30 bg-white px-7 py-3 text-sm font-semibold text-[#1B4332] transition-colors hover:border-[#1B4332] hover:bg-[#EAF1ED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={2} />
                <span>Order on WhatsApp</span>
              </a>
            )}
          </div>

          <p className="mt-6 text-xs text-[#654E42] sm:text-sm">
            Open Mon 10 AM – 11 PM
            <span className="mx-2 text-[#CBBBA8]" aria-hidden="true">·</span>
            Tue–Sun 12 PM – 11 PM
          </p>
        </div>

        {/* Visual Column */}
        <div className="lg:col-span-6">
          <div className="aspect-[4/3] h-full w-full overflow-hidden rounded-3xl bg-[#EFE6D8]">
            <SafeImage
              src={CAFE_IMAGES.heroSpread}
              alt="Table spread at The Irish Cafe featuring a wood-fired 12-inch Margherita pizza, Irish coffee topped with cream, and handmade burger"
              fallbackLabel="The Irish Cafe · KK Nagar"
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
            />
          </div>
        </div>
      </div>

      {/* Hairline Signature Highlights Strip */}
      <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#E4DACE] pt-7 sm:grid-cols-3 sm:gap-8 lg:mt-14">
        <div>
          <h2 className="font-display text-lg font-medium text-[#2C1A12]">Wood-Fired 12&quot; Pizzas</h2>
          <p className="mt-1 text-sm text-[#654E42]">
            18 stone-baked large pies from classic Margherita to half &amp; half DIY creations.
          </p>
        </div>
        <div>
          <h2 className="font-display text-lg font-medium text-[#2C1A12]">Handmade Burgers &amp; Steaks</h2>
          <p className="mt-1 text-sm text-[#654E42]">
            Ground-to-order patties, Shepherd&apos;s pie, braised lamb ribs, and Irish goulash.
          </p>
        </div>
        <div>
          <h2 className="font-display text-lg font-medium text-[#2C1A12]">Irish Coffee &amp; Quenchers</h2>
          <p className="mt-1 text-sm text-[#654E42]">
            Rich house coffee, cold frappes, boba shakes, mojitos, and warm eggless desserts.
          </p>
        </div>
      </div>
    </section>
  );
}
