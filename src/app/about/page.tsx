import type { Metadata } from "next";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { ABOUT_PAGE_CONTENT } from "@/data/aboutContent";

export const metadata: Metadata = {
  title: "About",
  description:
    "Get to know Special Events Channel—your all-access pass to events, meetings, conferences, audio and web-casts, newsletters, and local events.",
};

export default function AboutPage() {
  return (
    <section className="relative overflow-hidden bg-[#79B984] pt-36 pb-16 sm:pt-40 sm:pb-20 lg:pb-24">
      <div
        className="circle-breathe pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-white/20"
        aria-hidden="true"
      />
      <div
        style={{ animationDelay: "1.5s" }}
        className="circle-breathe pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-white/30"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-3xl px-5 sm:px-8">
        <RevealOnScroll>
          <div className="space-y-7">
            <div className="space-y-4">
              <h1 className="font-[family-name:var(--font-jakarta)] text-4xl font-bold tracking-tight text-[#171A18] sm:text-5xl">
                {ABOUT_PAGE_CONTENT.heading}
              </h1>
              <span
                className="block h-1 w-16 rounded-full bg-white"
                aria-hidden="true"
              />
            </div>

            <p className="font-sans text-lg leading-relaxed font-semibold text-[#171A18] sm:text-xl">
              {ABOUT_PAGE_CONTENT.lead}
            </p>

            <div className="space-y-4 border-t border-[#171A18]/15 pt-6 font-sans text-base leading-relaxed font-medium text-[#171A18]/90 sm:text-lg">
              {ABOUT_PAGE_CONTENT.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
