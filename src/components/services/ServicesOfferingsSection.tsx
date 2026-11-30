"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SERVICES_LIST } from "@/data/servicesContent";

export function ServicesOfferingsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (!hash) return;
    const matchedIdx = SERVICES_LIST.findIndex((item) => item.id === hash);
    if (matchedIdx !== -1) {
      const timer = window.setTimeout(() => setActiveIndex(matchedIdx), 0);
      return () => window.clearTimeout(timer);
    }
  }, []);

  const activeService = SERVICES_LIST[activeIndex];
  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + SERVICES_LIST.length) % SERVICES_LIST.length);
  const goNext = () =>
    setActiveIndex((prev) => (prev + 1) % SERVICES_LIST.length);

  return (
    <section className="relative overflow-hidden bg-gradient-to-t from-[#79B984] via-[#CFE9D4] to-white py-12 sm:py-16 lg:py-20">
      <RevealOnScroll className="pointer-events-none absolute inset-0" delayMs={80}>
        <div className="circle-breathe pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#79B984]/20" aria-hidden="true" />
        <div style={{ animationDelay: "1.4s" }} className="circle-breathe pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-white/30" aria-hidden="true" />
      </RevealOnScroll>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <RevealOnScroll>
          <div className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
            <div
              className="flex flex-col justify-between gap-2.5 lg:col-span-5"
              role="tablist"
              aria-label="Special Events Channel Offerings"
            >
              {SERVICES_LIST.map((service, idx) => {
                const isActive = idx === activeIndex;

                return (
                  <button
                    key={service.id}
                    id={service.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`group flex w-full items-center justify-between rounded-2xl border px-5 py-4 text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#277A4B]/50 ${
                      isActive
                        ? "border-[#171A18] bg-[#171A18] text-white shadow-md"
                        : "border-[#E8EEE9] bg-white/95 text-[#171A18] hover:border-[#79B984] hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`font-sans text-xs font-bold tracking-[0.18em] tabular-nums ${
                          isActive ? "text-[#79B984]" : "text-[#277A4B]"
                        }`}
                      >
                        {service.number}
                      </span>
                      <span className="font-[family-name:var(--font-jakarta)] text-base font-bold tracking-tight sm:text-lg">
                        {service.title}
                      </span>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`text-sm transition-transform duration-300 ${
                        isActive
                          ? "translate-x-0 text-[#79B984]"
                          : "-translate-x-1 text-[#47504A]/60 group-hover:translate-x-0 group-hover:text-[#277A4B]"
                      }`}
                    >
                      →
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-[#E8EEE9] bg-white shadow-lg">
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#171A18]">
                  {SERVICES_LIST.map((service, idx) => (
                    <div
                      key={service.id}
                      className={`absolute inset-0 transition-all duration-500 ease-out ${
                        idx === activeIndex
                          ? "scale-100 opacity-100"
                          : "pointer-events-none scale-105 opacity-0"
                      }`}
                    >
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        priority={idx === 0}
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover"
                      />
                    </div>
                  ))}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#171A18]/50 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute bottom-4 left-5 inline-flex items-center gap-2 rounded-full bg-[#171A18]/80 px-3.5 py-1.5 text-xs font-bold tracking-[0.16em] text-white backdrop-blur-xs">
                    <span className="h-2 w-2 rounded-full bg-[#79B984]" aria-hidden="true" />
                    <span>
                      {activeService.number} / 0{SERVICES_LIST.length}
                    </span>
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-6 p-7 sm:p-9">
                  <div className="grid">
                    {SERVICES_LIST.map((service, idx) => {
                      const isActive = idx === activeIndex;

                      return (
                        <div
                          key={service.id}
                          aria-hidden={!isActive}
                          className={`col-start-1 row-start-1 space-y-3 transition-opacity duration-300 ${
                            isActive
                              ? "opacity-100"
                              : "pointer-events-none invisible opacity-0"
                          }`}
                        >
                          <h2 className="font-[family-name:var(--font-jakarta)] text-2xl font-bold tracking-tight text-[#171A18] sm:text-3xl">
                            {service.title}
                          </h2>

                          {service.highlights ? (
                            <ul className="space-y-2.5 pt-1 pl-4">
                              {service.highlights.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-center gap-3 font-sans text-base font-medium text-[#47504A] sm:text-lg"
                                >
                                  <span
                                    className="h-2 w-2 shrink-0 rounded-full bg-[#79B984]"
                                    aria-hidden="true"
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="pt-1 font-sans text-base leading-relaxed text-[#47504A]">
                              {service.description}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between border-t border-[#E8EEE9] pt-4">
                    <span className="text-xs font-semibold tracking-[0.14em] text-[#47504A] uppercase">
                      Channel Program
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={goPrev}
                        aria-label="Previous offering"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E8EEE9] bg-[#F6F8F5] text-sm font-bold text-[#171A18] transition-colors hover:border-[#79B984] hover:bg-[#79B984]"
                      >
                        ←
                      </button>
                      <button
                        type="button"
                        onClick={goNext}
                        aria-label="Next offering"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E8EEE9] bg-[#F6F8F5] text-sm font-bold text-[#171A18] transition-colors hover:border-[#79B984] hover:bg-[#79B984]"
                      >
                        →
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
