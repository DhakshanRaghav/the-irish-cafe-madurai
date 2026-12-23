import { CAFE_IMAGES, CAFE_INFO } from '../data/menu';
import { SafeImage } from './SafeImage';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-16 border-t border-[#E4DACE] bg-[#FAF6F0] py-16 sm:scroll-mt-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Interior Photo */}
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] h-full w-full overflow-hidden rounded-3xl bg-[#EFE6D8]">
              <SafeImage
                src={CAFE_IMAGES.aboutInterior}
                alt="Warm wooden tables, deep emerald leather banquettes, and terracotta pendant lights inside The Irish Cafe"
                fallbackLabel="Warm wooden interior · KK Nagar"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Story Content */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-[#B86B43]">About &amp; Vibe</p>
            <h2
              id="about-heading"
              className="font-display mt-2 text-balance text-3xl font-semibold tracking-tight text-[#2C1A12] sm:text-4xl"
            >
              A warm slice of Irish comfort in KK Nagar
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#654E42]">
              Tucked along 4th Street in Karumbalai Main Road, {CAFE_INFO.name} brings together warm
              wooden interiors, soft pendant lighting, and a relaxed neighborhood hangout vibe where
              friends linger over unhurried conversations.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#654E42]">
              Our kitchen keeps things hearty and honest—bubbling 12-inch stone-baked pizzas,
              handmade burgers layered with house sauces, slow-braised lamb ribs, traditional Irish
              goulash, and freshly pulled espresso finished with velvety cream.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-[#E4DACE] pt-6 sm:grid-cols-3">
              <div>
                <p className="font-display text-2xl font-semibold tabular-nums text-[#1B4332]">
                  12&quot;
                </p>
                <p className="mt-0.5 text-xs text-[#654E42]">Stone-baked pizzas</p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold tabular-nums text-[#1B4332]">
                  88
                </p>
                <p className="mt-0.5 text-xs text-[#654E42]">Freshly made plates &amp; sips</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-display text-2xl font-semibold text-[#1B4332]">Cozy</p>
                <p className="mt-0.5 text-xs text-[#654E42]">Dine-in &amp; takeaway</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
