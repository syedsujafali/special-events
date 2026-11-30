import Link from "next/link";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { HOME_SERVICES } from "@/data/homeContent";

function ServiceIcon({ index }: { index: number }) {
  const icons = [
    <path
      key="0"
      d="M8 3v3m8-3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />,
    <path
      key="1"
      d="M7 4h7l4 4v12H7V4Zm7 0v4h4M10 12h5m-5 4h5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />,
    <path
      key="2"
      d="M12 14a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3Zm6-3a6 6 0 0 1-12 0m6 6v3m-3 0h6"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />,
    <path
      key="3"
      d="M4 6.5A2.5 2.5 0 0 1 6.5 4H12v15H6.5A2.5 2.5 0 0 0 4 21V6.5Zm16 0A2.5 2.5 0 0 0 17.5 4H12v15h5.5a2.5 2.5 0 0 1 2.5 2V6.5Z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />,
    <path
      key="4"
      d="M4 11v2a2 2 0 0 0 2 2h2l5 4V5L8 9H6a2 2 0 0 0-2 2Zm13-2.5a5 5 0 0 1 0 7"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />,
    <path
      key="5"
      d="M5 6h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H9l-4 3v-3H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />,
  ];

  return (
    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8EEE9] text-[#277A4B] transition-colors group-hover:bg-[#79B984] group-hover:text-white">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        {icons[index % icons.length]}
      </svg>
    </div>
  );
}

export function ServicesPreviewSection() {
  return (
    <section className="relative overflow-hidden border-b border-[#E8EEE9] bg-gradient-to-b from-[#79B984] via-[#CFE9D4] to-white py-8 sm:py-10 lg:py-11">
      <RevealOnScroll className="pointer-events-none absolute inset-0" delayMs={80}>
        <div
          className="circle-breathe pointer-events-none absolute -top-24 -right-24 h-72 w-72 rotate-12 rounded-[3rem] bg-white/25"
          aria-hidden="true"
        />
        <div
          style={{ animationDelay: "1.4s" }}
          className="circle-breathe pointer-events-none absolute -top-10 right-8 h-52 w-52 -rotate-12 rounded-[2.5rem] bg-white/35"
          aria-hidden="true"
        />
        <div
          style={{ animationDelay: "0.8s" }}
          className="circle-breathe pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 -rotate-12 rounded-[3rem] bg-[#79B984]/20"
          aria-hidden="true"
        />
        <div
          style={{ animationDelay: "2.1s" }}
          className="circle-breathe pointer-events-none absolute -bottom-10 left-8 h-52 w-52 rotate-12 rounded-[2.5rem] bg-[#B9DFC1]/35"
          aria-hidden="true"
        />
      </RevealOnScroll>

      <div className="relative z-10 mx-auto max-w-6xl space-y-7 px-5 sm:px-8">
        <RevealOnScroll>
          <div className="mx-auto max-w-xl space-y-3 text-center">
            <h2 className="font-[family-name:var(--font-jakarta)] text-3xl font-bold tracking-tight text-[#171A18] sm:text-4xl">
              What We Do
            </h2>
            <p className="text-base leading-relaxed text-[#171A18]/85">
              Focused media, reporting, and resources for the meetings and
              special events industry.
            </p>
          </div>
        </RevealOnScroll>

        <div className="flex flex-wrap justify-center gap-5">
          {HOME_SERVICES.map((service, idx) => (
            <RevealOnScroll
              key={service.number}
              delayMs={idx * 50}
              className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.875rem)]"
            >
              <Link
                href={service.href}
                className="group flex h-full flex-col gap-3.5 rounded-2xl border border-[#E8EEE9] bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <ServiceIcon index={idx} />
                <div className="space-y-2">
                  <h3 className="font-[family-name:var(--font-jakarta)] text-lg font-bold tracking-tight text-[#171A18] transition-colors group-hover:text-[#79B984]">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#47504A]">
                    {service.description}
                  </p>
                </div>
              </Link>
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll>
          <div className="text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full bg-[#171A18] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#277A4B]"
            >
              <span>View All Services</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
