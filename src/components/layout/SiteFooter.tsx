import Link from "next/link";
import { SpecialEventsLogo } from "@/components/brand/SpecialEventsLogo";
import { PRIMARY_NAV, VERIFIED_ATTRIBUTION } from "@/data/navigation";

export function SiteFooter() {
  return (
    <footer className="overflow-x-clip border-t-2 border-[#79B984] bg-white text-[#171A18]">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-14">
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-3 lg:col-span-5">
            <Link
              href="/"
              aria-label="Special Events Channel Home"
              className="inline-block w-fit transition-opacity hover:opacity-85"
            >
              <SpecialEventsLogo size="lg" />
            </Link>
            <p className="pl-5 font-[family-name:var(--font-jakarta)] text-xs font-bold tracking-[0.22em] text-[#277A4B] uppercase sm:pl-6">
              everyday is a special event
            </p>
          </div>

          <div className="flex flex-col justify-between lg:col-span-7 lg:items-end">
            <div className="inline-flex h-full w-full flex-col justify-between gap-8 sm:w-auto">
              <nav
                aria-label="Footer"
                className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 pt-1"
              >
                <span className="font-[family-name:var(--font-jakarta)] text-xs font-bold tracking-[0.16em] text-[#277A4B] uppercase">
                  Navigation :-
                </span>
                {PRIMARY_NAV.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="font-[family-name:var(--font-jakarta)] text-[15px] font-bold tracking-wide text-[#171A18] transition-colors hover:text-[#79B984]"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <a
                href={VERIFIED_ATTRIBUTION.renaissanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full flex-col items-center justify-between gap-2 rounded-xl bg-gradient-to-r from-[#5B7BB2] via-[#0E3B8A] to-[#082A6B] px-5 py-3 text-white shadow-sm transition-opacity hover:opacity-95 sm:w-auto sm:flex-row sm:gap-4"
              >
                <span className="text-center font-sans text-xs font-medium tracking-wide text-white/95 sm:text-[13px] sm:whitespace-nowrap">
                  Need Help Planning your event?{" "}
                  <strong className="font-bold text-white">Trust the Experts.</strong>
                </span>
                <span className="border-white/30 font-serif text-xs font-medium tracking-[0.24em] whitespace-nowrap text-white uppercase sm:border-l sm:pl-4 sm:text-sm">
                  RENAISSANCE
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-[#E8EEE9] pt-6 text-center text-xs font-medium tracking-[0.12em] text-[#5B655E] uppercase lg:text-left">
          <p>{VERIFIED_ATTRIBUTION.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
