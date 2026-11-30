"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { HERO_CONTENT, HERO_SLIDES } from "@/data/homeContent";

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [prevSlide, setPrevSlide] = useState(0);
  const [hasCycled, setHasCycled] = useState(false);

  const goToSlide = useCallback((nextIndex: number) => {
    setHasCycled(true);
    setActiveSlide((current) => {
      if (current === nextIndex) return current;
      setPrevSlide(current);
      return nextIndex;
    });
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const timer = window.setInterval(() => {
      setHasCycled(true);
      setActiveSlide((current) => {
        setPrevSlide(current);
        return (current + 1) % HERO_SLIDES.length;
      });
    }, 3600);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#171A18] pt-24">
      {HERO_SLIDES.map((slide, idx) => {
        const isActive = idx === activeSlide;
        const isPrev = idx === prevSlide && idx !== activeSlide;
        const activeAnimClass =
          !hasCycled && idx === 0 ? "hero-slide-initial" : `hero-slide-anim-${idx}`;

        return (
          <div
            key={slide.src}
            className={`absolute inset-0 ${
              isActive
                ? `${activeAnimClass} z-[2]`
                : isPrev
                  ? "z-[1]"
                  : "pointer-events-none z-0 opacity-0"
            }`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={idx === 0}
              sizes="100vw"
              className="object-cover object-center brightness-[1.03] contrast-[1.04] saturate-[1.06]"
            />
          </div>
        );
      })}

      <div
        className="absolute inset-0 z-[3] bg-[radial-gradient(ellipse_at_center,rgba(23,26,24,0.44)_0%,rgba(23,26,24,0.22)_65%,rgba(23,26,24,0.34)_100%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-5 py-16 text-center sm:px-8 lg:py-24">
        <div className="mx-auto space-y-8">
          <h1 className="font-[family-name:var(--font-jakarta)] leading-[1.15] tracking-[0.02em] text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.75)]">
            <span
              style={{ animationDelay: "160ms" }}
              className="hero-slide-in block text-3xl leading-snug font-medium tracking-[0.04em] text-white sm:text-4xl lg:text-[3.1rem]"
            >
              Welcome to the
            </span>
            <span
              style={{ animationDelay: "300ms" }}
              className="hero-slide-in mt-3 block text-4xl leading-[1.15] font-bold tracking-[0.02em] text-white sm:text-6xl lg:text-[4.5rem]"
            >
              Special Events Channel
            </span>
            <span
              style={{ animationDelay: "460ms" }}
              className="hero-tagline-reveal mt-5 block font-[family-name:var(--font-jakarta)] text-2xl leading-tight font-bold tracking-[0.06em] text-[#B9DFC1] uppercase drop-shadow-[0_2px_14px_rgba(0,0,0,0.85)] sm:text-4xl lg:text-[2.85rem]"
            >
              {HERO_CONTENT.tagline}
            </span>
          </h1>

          <div
            style={{ animationDelay: "620ms" }}
            className="hero-fade-in flex flex-wrap items-center justify-center gap-4 pt-2"
          >
            <Link
              href={HERO_CONTENT.primaryCta.href}
              className="inline-flex items-center justify-center rounded-full bg-[#79B984] px-7 py-3.5 text-sm font-semibold text-[#171A18] shadow-lg shadow-[#171A18]/25 transition-colors hover:bg-[#B9DFC1]"
            >
              {HERO_CONTENT.primaryCta.label}
            </Link>
            <Link
              href={HERO_CONTENT.secondaryCta.href}
              className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#171A18] shadow-lg shadow-[#171A18]/25 transition-colors hover:bg-[#F6F8F5]"
            >
              {HERO_CONTENT.secondaryCta.label}
            </Link>
          </div>
        </div>
      </div>

      <div
        style={{ animationDelay: "720ms" }}
        className="hero-fade-in absolute inset-x-0 bottom-6 z-10 flex items-center justify-center gap-2.5"
        role="tablist"
        aria-label="Hero slideshow navigation"
      >
        {HERO_SLIDES.map((slide, idx) => (
          <button
            key={slide.src}
            type="button"
            role="tab"
            aria-selected={idx === activeSlide}
            aria-label={`Show slide ${idx + 1}`}
            onClick={() => goToSlide(idx)}
            className={`h-2 rounded-full transition-all duration-300 ${
              idx === activeSlide
                ? "w-7 bg-[#79B984]"
                : "w-2 bg-white/55 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
