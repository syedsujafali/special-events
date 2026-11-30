"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SpecialEventsLogo } from "@/components/brand/SpecialEventsLogo";
import { PRIMARY_NAV } from "@/data/navigation";
import { SERVICES_LIST } from "@/data/servicesContent";

interface MobileNavProps {
  isOpen: boolean;
  pathname: string;
  onClose: () => void;
}

export function MobileNav({ isOpen, pathname, onClose }: MobileNavProps) {
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, onClose]);

  return (
    <div
      onClick={onClose}
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-50 flex justify-end overflow-hidden bg-[#171A18]/45 backdrop-blur-xs transition-opacity duration-350 ease-out lg:hidden ${
        isOpen ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`flex h-full w-full max-w-[320px] flex-col justify-between overflow-y-auto overscroll-contain bg-white p-6 shadow-2xl transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div>
          <div className="flex items-center justify-between border-b border-[#E8EEE9] pb-5">
            <SpecialEventsLogo size="sm" className="h-11" />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E8EEE9] bg-[#F6F8F5] text-[#171A18] transition-colors hover:bg-[#79B984]"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path
                  d="M4.5 4.5L13.5 13.5M13.5 4.5L4.5 13.5"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <p className="mt-6 text-[11px] font-bold tracking-[0.18em] text-[#79B984] uppercase">
            Navigation
          </p>

          <nav aria-label="Mobile" className="mt-3 flex flex-col divide-y divide-[#E8EEE9]">
            {PRIMARY_NAV.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              if (item.href === "/services") {
                return (
                  <div key={item.href} className="py-1">
                    <button
                      type="button"
                      onClick={() => setServicesOpen((prev) => !prev)}
                      aria-expanded={servicesOpen}
                      className={`flex w-full items-center justify-between py-3 font-[family-name:var(--font-jakarta)] text-xl font-bold tracking-tight transition-colors ${
                        servicesOpen || active ? "text-[#277A4B]" : "text-[#171A18]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span
                        className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition-all duration-300 ${
                          servicesOpen
                            ? "rotate-180 bg-[#79B984] text-[#171A18]"
                            : "bg-[#F6F8F5] text-[#5B655E]"
                        }`}
                      >
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                          <path
                            d="M4 6l4 4 4-4"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </button>

                    <div
                      className={`grid transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        servicesOpen ? "grid-rows-[1fr] pb-3 opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="space-y-1 rounded-2xl border border-[#E8EEE9] bg-[#F6F8F5] p-3">
                          {SERVICES_LIST.map((service) => (
                            <Link
                              key={service.id}
                              href={`/services#${service.id}`}
                              onClick={onClose}
                              className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold text-[#171A18] transition-colors hover:bg-white hover:text-[#277A4B]"
                            >
                              <span className="text-[11px] font-bold text-[#79B984] tabular-nums">
                                {service.number}
                              </span>
                              <span>{service.title}</span>
                            </Link>
                          ))}
                          <Link
                            href="/services"
                            onClick={onClose}
                            className="mt-1 flex items-center justify-between rounded-xl bg-white px-3 py-2 text-xs font-bold tracking-wide text-[#277A4B] uppercase"
                          >
                            <span>View All Services</span>
                            <span aria-hidden="true">&rarr;</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={`flex items-center justify-between py-4 font-[family-name:var(--font-jakarta)] text-xl font-bold tracking-tight transition-colors ${
                    active ? "text-[#277A4B]" : "text-[#171A18] hover:text-[#79B984]"
                  }`}
                >
                  <span>{item.label}</span>
                  {active && <span className="h-2 w-2 rounded-full bg-[#79B984]" aria-hidden="true" />}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-8 space-y-4 border-t border-[#E8EEE9] pt-5">
          <p className="text-center text-[11px] font-semibold tracking-[0.16em] text-[#5B655E] uppercase">
            everyday is a special event
          </p>
          <Link
            href="/services#reports-insights"
            onClick={onClose}
            className="flex w-full items-center justify-center rounded-full bg-[#79B984] px-5 py-3.5 text-sm font-semibold text-[#171A18] transition-colors hover:bg-[#B9DFC1]"
          >
            Special Events Report
          </Link>
        </div>
      </div>
    </div>
  );
}
