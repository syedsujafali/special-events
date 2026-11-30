"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SpecialEventsLogo } from "@/components/brand/SpecialEventsLogo";
import { FullScreenMenu } from "@/components/layout/FullScreenMenu";
import { MobileNav } from "@/components/layout/MobileNav";

export function SiteHeader() {
  const pathname = usePathname();
  const [desktopMenuOpen, setDesktopMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`header-enter fixed inset-x-0 top-0 z-40 border-b border-[#E8EEE9] bg-white transition-shadow duration-300 ${
          scrolled ? "shadow-xs" : ""
        }`}
      >
        <div className="mx-auto flex h-24 max-w-6xl items-center justify-between px-5 sm:px-8 lg:h-28">
          <Link
            href="/"
            aria-label="Special Events Channel Home"
            style={{ animationDelay: "120ms" }}
            className="header-item-enter inline-flex items-center transition-opacity hover:opacity-85"
          >
            <SpecialEventsLogo size="sm" className="h-14 sm:h-16" />
          </Link>

          <button
            type="button"
            onClick={() => setDesktopMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={desktopMenuOpen}
            style={{ animationDelay: "200ms" }}
            className="header-item-enter hidden items-center gap-2.5 rounded-full border border-[#171A18]/25 bg-transparent px-5 py-2.5 text-xs font-bold tracking-[0.16em] text-[#171A18] uppercase transition-colors hover:bg-[#171A18] hover:text-white lg:inline-flex"
          >
            <span>Menu</span>
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M3 6H17M3 10H17M3 14H17"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open mobile navigation menu"
            aria-expanded={mobileMenuOpen}
            style={{ animationDelay: "200ms" }}
            className="header-item-enter inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E8EEE9] bg-[#F6F8F5] text-[#171A18] transition-colors hover:bg-[#79B984] lg:hidden"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M3 5.5H17M3 10H17M3 14.5H17"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </header>

      <FullScreenMenu
        isOpen={desktopMenuOpen}
        pathname={pathname}
        onClose={() => setDesktopMenuOpen(false)}
      />
      <MobileNav
        isOpen={mobileMenuOpen}
        pathname={pathname}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
}
