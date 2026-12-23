import { Instagram, Phone } from 'lucide-react';
import { CAFE_INFO } from '../data/menu';

interface FooterProps {
  hasCartBar: boolean;
}

export function Footer({ hasCartBar }: FooterProps) {
  return (
    <footer
      className={`border-t border-[#2C1A12]/10 bg-[#2C1A12] text-[#FAF6F0] ${
        hasCartBar ? 'pb-24 sm:pb-24' : 'pb-12'
      } pt-14`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
          {/* Brand & Address */}
          <div className="md:col-span-5">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[#FAF6F0]">
              {CAFE_INFO.name}
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#FAF6F0]/75">
              {CAFE_INFO.address}
            </p>
          </div>

          {/* Hours */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-[#FAF6F0]">Hours</h3>
            <ul className="mt-3 space-y-1.5 text-sm text-[#FAF6F0]/75">
              {CAFE_INFO.hours.map((entry) => (
                <li key={entry.days} className="tabular-nums">
                  <span className="text-[#FAF6F0]/90">{entry.days}:</span> {entry.time}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-[#FAF6F0]">Connect</h3>
            <div className="mt-3 flex flex-col gap-2.5 text-sm">
              <a
                href={CAFE_INFO.phoneHref}
                className="inline-flex w-fit items-center gap-2 tabular-nums text-[#FAF6F0]/80 transition-colors hover:text-[#FAF6F0]"
              >
                <Phone className="h-4 w-4 text-[#B86B43]" strokeWidth={2} />
                <span>{CAFE_INFO.phoneDisplay}</span>
              </a>
              <a
                href={CAFE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 text-[#FAF6F0]/80 transition-colors hover:text-[#FAF6F0]"
              >
                <Instagram className="h-4 w-4 text-[#B86B43]" strokeWidth={2} />
                <span>{CAFE_INFO.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#FAF6F0]/15 pt-6 text-xs text-[#FAF6F0]/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {CAFE_INFO.name}, {CAFE_INFO.neighborhood}.
          </p>
          <p>{CAFE_INFO.hoursInline}</p>
        </div>
      </div>
    </footer>
  );
}
