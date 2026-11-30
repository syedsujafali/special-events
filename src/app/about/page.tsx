import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { ABOUT_PAGE_CONTENT } from "@/data/aboutContent";

export const metadata: Metadata = {
  title: "About",
  description:
    "Get to know Special Events Channel—your all-access pass to events, meetings, conferences, audio and web-casts, newsletters, and local events.",
};

export default function AboutPage() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-t from-[#B9DFC1]/75 via-[#E8EEE9]/70 to-white pt-36 pb-16 sm:pt-40 sm:pb-20 lg:pb-24">
      <div
        className="circle-breathe pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#79B984]/20"
        aria-hidden="true"
      />
      <div
        style={{ animationDelay: "1.5s" }}
        className="circle-breathe pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-white/40"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <RevealOnScroll>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-7 lg:col-span-7">
              <div className="space-y-4">
                <h1 className="font-[family-name:var(--font-jakarta)] text-4xl font-bold tracking-tight text-[#171A18] sm:text-5xl">
                  {ABOUT_PAGE_CONTENT.heading}
                </h1>
                <span
                  className="block h-1 w-16 rounded-full bg-[#79B984]"
                  aria-hidden="true"
                />
              </div>

              <p className="font-sans text-lg leading-relaxed font-semibold text-[#171A18] sm:text-xl">
                {ABOUT_PAGE_CONTENT.lead}
              </p>

              <div className="space-y-4 border-t border-[#171A18]/20 pt-6 font-sans text-base leading-relaxed font-medium text-[#171A18] sm:text-lg">
                {ABOUT_PAGE_CONTENT.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full bg-[#171A18] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#277A4B]"
                >
                  <span>Explore What We Do</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border-2 border-white bg-[#F6F8F5] shadow-md">
                <Image
                  src="/images/about-editorial.jpg"
                  alt="Editorial and industry professionals collaborating around a table"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
