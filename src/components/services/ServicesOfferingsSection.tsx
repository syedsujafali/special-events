import Image from "next/image";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SERVICES_LIST } from "@/data/servicesContent";

export function ServicesOfferingsSection() {
  return (
    <section className="relative overflow-hidden bg-[#79B984] py-12 sm:py-16 lg:py-20">
      <RevealOnScroll className="pointer-events-none absolute inset-0" delayMs={80}>
        <div
          className="circle-breathe pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/20"
          aria-hidden="true"
        />
        <div
          style={{ animationDelay: "1.4s" }}
          className="circle-breathe pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-white/25"
          aria-hidden="true"
        />
      </RevealOnScroll>

      <div className="relative z-10 mx-auto max-w-6xl space-y-6 px-5 sm:px-8">
        {SERVICES_LIST.map((service, idx) => {
          const isEven = idx % 2 === 1;

          return (
            <RevealOnScroll key={service.id} delayMs={idx * 50}>
              <article
                id={service.id}
                className="grid overflow-hidden rounded-3xl border border-[#E8EEE9] bg-white shadow-sm lg:grid-cols-12"
              >
                <div
                  className={`relative aspect-[16/10] bg-[#F6F8F5] lg:col-span-5 lg:aspect-auto lg:min-h-[260px] ${
                    isEven ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>

                <div
                  className={`flex flex-col justify-center space-y-3 p-7 sm:p-10 lg:col-span-7 ${
                    isEven ? "lg:order-1" : ""
                  }`}
                >
                  <span className="font-sans text-xs font-bold tracking-[0.2em] text-[#79B984] tabular-nums uppercase">
                    {service.number}
                  </span>
                  <h2 className="font-[family-name:var(--font-jakarta)] text-2xl font-bold tracking-tight text-[#171A18] sm:text-3xl">
                    {service.title}
                  </h2>
                  <p className="max-w-xl font-sans text-base leading-relaxed text-[#47504A]">
                    {service.description}
                  </p>
                </div>
              </article>
            </RevealOnScroll>
          );
        })}
      </div>
    </section>
  );
}
