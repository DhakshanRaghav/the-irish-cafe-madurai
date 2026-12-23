import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { CAFE_INFO } from '../data/menu';

export function LocationSection() {
  return (
    <section
      id="timings"
      aria-labelledby="visit-heading"
      className="scroll-mt-16 border-t border-[#E4DACE] bg-[#F5EFE6]/70 py-16 sm:scroll-mt-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <p className="text-sm font-medium text-[#B86B43]">Visit Us</p>
          <h2
            id="visit-heading"
            className="font-display mt-1 text-3xl font-semibold tracking-tight text-[#2C1A12] sm:text-4xl"
          >
            Timings &amp; Location
          </h2>
          <p className="mt-2 text-sm text-[#654E42] sm:text-base">
            Drop by for a quiet morning cup on Mondays, long lunches, or late evening wood-fired
            dinners all week.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Timings Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#E4DACE] bg-white p-6 sm:p-8">
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EAF1ED] text-[#1B4332]">
                <Clock className="h-5 w-5" strokeWidth={2} />
              </div>
              <h3 className="font-display mt-4 text-2xl font-semibold text-[#2C1A12]">
                Opening Hours
              </h3>

              <dl className="mt-5 divide-y divide-[#F0E8DC] text-sm sm:text-base">
                {CAFE_INFO.hours.map((entry) => (
                  <div
                    key={entry.days}
                    className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
                  >
                    <dt className="font-medium text-[#2C1A12]">{entry.days}</dt>
                    <dd className="tabular-nums text-[#654E42]">{entry.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-6 border-t border-[#F0E8DC] pt-5">
              <p className="text-xs text-[#654E42]">Call for table enquiries or quick takeaways</p>
              <a
                href={CAFE_INFO.phoneHref}
                className="mt-2 inline-flex min-h-[40px] items-center gap-2 text-base font-semibold tabular-nums text-[#1B4332] hover:underline"
              >
                <Phone className="h-4 w-4" strokeWidth={2} />
                <span>{CAFE_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Location Card */}
          <div
            id="location"
            className="scroll-mt-20 flex flex-col justify-between rounded-3xl border border-[#E4DACE] bg-white p-6 sm:p-8"
          >
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F7ECE4] text-[#B86B43]">
                <MapPin className="h-5 w-5" strokeWidth={2} />
              </div>
              <h3 className="font-display mt-4 text-2xl font-semibold text-[#2C1A12]">
                Find Us in KK Nagar
              </h3>
              <address className="mt-4 not-italic text-base leading-relaxed text-[#654E42]">
                {CAFE_INFO.address}
              </address>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={CAFE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#1B4332] px-6 text-sm font-semibold text-[#FAF6F0] transition-colors hover:bg-[#143326] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
              >
                <MapPin className="h-4 w-4" strokeWidth={2} />
                <span>Get Directions</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-80" strokeWidth={2} />
              </a>

              <a
                href={CAFE_INFO.phoneHref}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#E4DACE] bg-[#FAF6F0] px-6 text-sm font-semibold text-[#2C1A12] transition-colors hover:border-[#CBBBA8] hover:bg-[#F2EBE0]"
              >
                <Phone className="h-4 w-4" strokeWidth={2} />
                <span>Call Café</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
