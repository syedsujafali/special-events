"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SpecialEventsLogo } from "@/components/brand/SpecialEventsLogo";
import { HOME_SERVICES } from "@/data/homeContent";
import { PRIMARY_NAV } from "@/data/navigation";

interface FullScreenMenuProps {
  isOpen: boolean;
  pathname: string;
  onClose: () => void;
}

export function FullScreenMenu({
  isOpen,
  pathname,
  onClose,
}: FullScreenMenuProps) {
  const [servicesExpanded, setServicesExpanded] = useState(false);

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
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-50 hidden flex-col bg-gradient-to-t from-[#79B984] via-[#CFE9D4] to-white text-[#171A18] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:flex ${
        isOpen ? "translate-x-0" : "-translate-x-full pointer-events-none"
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Site Navigation"
    >
      <div className="mx-auto flex h-28 w-full max-w-6xl shrink-0 items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          onClick={onClose}
          className="inline-flex items-center transition-opacity hover:opacity-85"
        >
          <SpecialEventsLogo size="sm" className="h-14 sm:h-16" />
        </Link>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="inline-flex items-center gap-2 rounded-full border border-[#171A18]/30 bg-transparent px-5 py-2.5 text-xs font-bold tracking-[0.16em] text-[#171A18] uppercase transition-colors hover:bg-[#171A18] hover:text-white"
        >
          <span>Close</span>
          <span aria-hidden="true">&times;</span>
        </button>
      </div>

      <div className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-10 overflow-y-auto px-5 py-8 sm:px-8 lg:grid-cols-12">
        <nav aria-label="Full screen navigation" className="space-y-4 lg:col-span-5">
          {PRIMARY_NAV.map((item) => {
            const isServices = item.href === "/services";
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            if (isServices) {
              return (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => setServicesExpanded((prev) => !prev)}
                  aria-expanded={servicesExpanded}
                  className={`block rounded-lg text-left font-[family-name:var(--font-jakarta)] text-4xl font-bold tracking-tight transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#277A4B]/45 focus-visible:ring-offset-4 sm:text-5xl lg:text-6xl ${
                    servicesExpanded || active
                      ? "text-[#277A4B]"
                      : "text-[#171A18] hover:text-[#277A4B]"
                  }`}
                >
                  {item.label}
                </button>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`block rounded-lg font-[family-name:var(--font-jakarta)] text-4xl font-bold tracking-tight transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#277A4B]/45 focus-visible:ring-offset-4 sm:text-5xl lg:text-6xl ${
                  active ? "text-[#277A4B]" : "text-[#171A18] hover:text-[#277A4B]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-6 lg:col-span-7 lg:border-l lg:border-[#171A18]/15 lg:pl-14">
          <div className="space-y-1.5">
            <p className="text-xs font-bold tracking-[0.2em] text-[#171A18]/75 uppercase">
              Special Events Channel
            </p>
            <p className="font-[family-name:var(--font-jakarta)] text-2xl font-semibold text-[#171A18]/90">
              everyday is a special event
            </p>
          </div>

          <div
            className={`grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              servicesExpanded
                ? "grid-rows-[1fr] opacity-100"
                : "pointer-events-none grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden">
              <div className="space-y-5 pt-2">
                <div className="grid gap-3.5 sm:grid-cols-2">
                  {HOME_SERVICES.map((service, idx) => (
                    <Link
                      key={service.number}
                      href={service.href}
                      onClick={onClose}
                      style={{
                        transitionDelay: servicesExpanded ? `${idx * 45}ms` : "0ms",
                      }}
                      className={`group rounded-2xl bg-white/90 p-4 transition-all duration-400 ease-out hover:bg-white ${
                        servicesExpanded
                          ? "translate-x-0 opacity-100"
                          : "-translate-x-4 opacity-0"
                      }`}
                    >
                      <p className="font-[family-name:var(--font-jakarta)] text-base font-bold text-[#171A18] group-hover:text-[#277A4B]">
                        {service.title}
                      </p>
                      <p className="mt-1 line-clamp-1 text-xs text-[#47504A]">
                        {service.description}
                      </p>
                    </Link>
                  ))}
                </div>

                <Link
                  href="/services"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-full bg-[#171A18] px-6 py-3 text-xs font-semibold tracking-wide text-white uppercase transition-colors hover:bg-white hover:text-[#171A18]"
                >
                  <span>View All Services</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
