import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { OUR_GOAL_CONTENT } from "@/data/homeContent";

export function OurGoalSection() {
  return (
    <section className="relative overflow-hidden border-b border-[#E8EEE9] bg-white py-8 sm:py-10 lg:py-12">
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

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
        <RevealOnScroll>
          <div className="space-y-4">
            <div className="space-y-3">
              <h2 className="font-[family-name:var(--font-jakarta)] text-3xl font-bold tracking-tight text-[#171A18] sm:text-4xl lg:text-5xl">
                {OUR_GOAL_CONTENT.eyebrow}
              </h2>
              <span
                className="mx-auto block h-1 w-14 rounded-full bg-[#79B984]"
                aria-hidden="true"
              />
            </div>

            <p className="font-sans text-lg leading-relaxed text-[#2D332F] sm:text-xl sm:leading-relaxed">
              {OUR_GOAL_CONTENT.body}
            </p>

            <p className="pt-2 font-[family-name:var(--font-jakarta)] text-lg font-semibold text-[#277A4B] sm:text-xl">
              {OUR_GOAL_CONTENT.closing}
            </p>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
