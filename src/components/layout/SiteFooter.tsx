import Link from "next/link";
import { SpecialEventsLogo } from "@/components/brand/SpecialEventsLogo";
import { PRIMARY_NAV, VERIFIED_ATTRIBUTION } from "@/data/navigation";

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-[#79B984] bg-white text-[#171A18]">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-14">
        <div className="flex flex-col items-center text-center">
          <Link
            href="/"
            aria-label="Special Events Channel Home"
            className="inline-block transition-opacity hover:opacity-85"
          >
            <SpecialEventsLogo size="lg" />
          </Link>

          <p className="mt-3 font-[family-name:var(--font-jakarta)] text-xs font-bold tracking-[0.24em] text-[#79B984] uppercase sm:text-sm">
            everyday is a special event
          </p>

          <nav
            aria-label="Footer"
            className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 border-y border-[#E8EEE9] px-6 py-5"
          >
            {PRIMARY_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-[family-name:var(--font-jakarta)] text-sm font-semibold tracking-wide text-[#171A18] transition-colors hover:text-[#79B984]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <a
            href={VERIFIED_ATTRIBUTION.renaissanceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 flex w-full max-w-2xl flex-col items-center justify-between gap-2 rounded-xl bg-gradient-to-r from-[#5B7BB2] via-[#0E3B8A] to-[#082A6B] px-6 py-3.5 text-white shadow-sm transition-opacity hover:opacity-95 sm:flex-row"
          >
            <span className="font-sans text-xs font-medium tracking-wide text-white/95 sm:text-sm">
              Need Help Planning your event?{" "}
              <strong className="font-bold text-white">Trust the Experts.</strong>
            </span>
            <span className="border-white/30 font-serif text-sm font-medium tracking-[0.26em] text-white uppercase sm:border-l sm:pl-4 sm:text-base">
              RENAISSANCE
            </span>
          </a>
        </div>

        <div className="mt-10 border-t border-[#E8EEE9] pt-6 text-center text-xs font-medium tracking-[0.12em] text-[#5B655E] uppercase">
          <p>{VERIFIED_ATTRIBUTION.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
