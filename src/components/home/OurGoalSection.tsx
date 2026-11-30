import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { OUR_GOAL_CONTENT } from "@/data/homeContent";

export function OurGoalSection() {
  return (
    <section className="relative overflow-hidden border-b border-[#E8EEE9] bg-white py-12 sm:py-16">
      <RevealOnScroll className="pointer-events-none absolute inset-0" delayMs={80}>
        <div
          className="circle-breathe pointer-events-none absolute -top-20 -right-20 h-44 w-72 rotate-25 rounded-full bg-[#79B984]/25"
          aria-hidden="true"
        />
        <div
          style={{ animationDelay: "1.2s" }}
          className="circle-breathe pointer-events-none absolute -top-8 right-4 h-32 w-52 rotate-25 rounded-full bg-[#B9DFC1]/45"
          aria-hidden="true"
        />
        <div
          style={{ animationDelay: "0.8s" }}
          className="circle-breathe pointer-events-none absolute -bottom-20 -left-20 h-44 w-72 rotate-25 rounded-full bg-[#79B984]/25"
          aria-hidden="true"
        />
        <div
          style={{ animationDelay: "2s" }}
          className="circle-breathe pointer-events-none absolute -bottom-8 left-4 h-32 w-52 rotate-25 rounded-full bg-[#B9DFC1]/45"
          aria-hidden="true"
        />
      </RevealOnScroll>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <RevealOnScroll>
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-4 lg:col-span-4">
              <h2 className="font-[family-name:var(--font-jakarta)] text-3xl font-bold tracking-tight text-[#171A18] sm:text-4xl lg:text-5xl">
                {OUR_GOAL_CONTENT.eyebrow}
              </h2>
              <span
                className="block h-1 w-14 rounded-full bg-[#79B984]"
                aria-hidden="true"
              />
            </div>

            <div className="space-y-6 lg:col-span-8 lg:border-l lg:border-[#E8EEE9] lg:pl-12">
              <p className="font-sans text-lg leading-relaxed text-[#2D332F] sm:text-xl sm:leading-relaxed">
                {OUR_GOAL_CONTENT.body}
              </p>

              <div className="rounded-r-2xl border-l-4 border-[#79B984] bg-[#F6F8F5] px-6 py-4">
                <p className="font-[family-name:var(--font-jakarta)] text-base font-semibold text-[#277A4B] sm:text-lg">
                  {OUR_GOAL_CONTENT.closing}
                </p>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
