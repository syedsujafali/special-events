import Image from "next/image";
import Link from "next/link";
import { HERO_CONTENT } from "@/data/homeContent";

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#171A18] pt-24">
      <Image
        src={HERO_CONTENT.image.src}
        alt={HERO_CONTENT.image.alt}
        fill
        priority
        sizes="100vw"
        className="hero-bg-zoom object-cover object-center"
      />

      <div className="absolute inset-0 bg-[#171A18]/55" aria-hidden="true" />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-5 py-16 text-center sm:px-8 lg:py-24">
        <div className="mx-auto space-y-8">
          <h1 className="font-[family-name:var(--font-jakarta)] leading-[1.15] tracking-[0.02em] text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.75)]">
            <span
              style={{ animationDelay: "80ms" }}
              className="hero-slide-in block text-3xl leading-snug font-medium tracking-[0.04em] text-white sm:text-4xl lg:text-[3.1rem]"
            >
              Welcome to the
            </span>
            <span
              style={{ animationDelay: "220ms" }}
              className="hero-slide-in mt-3 block text-4xl leading-[1.15] font-bold tracking-[0.02em] text-white sm:text-6xl lg:text-[4.5rem]"
            >
              Special Events Channel
            </span>
            <span
              style={{ animationDelay: "400ms" }}
              className="hero-tagline-reveal mt-5 block font-[family-name:var(--font-jakarta)] text-2xl leading-tight font-bold tracking-[0.06em] text-[#B9DFC1] uppercase drop-shadow-[0_2px_14px_rgba(0,0,0,0.85)] sm:text-4xl lg:text-[2.85rem]"
            >
              {HERO_CONTENT.tagline}
            </span>
          </h1>

          <div
            style={{ animationDelay: "560ms" }}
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
              className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#171A18]"
            >
              {HERO_CONTENT.secondaryCta.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
