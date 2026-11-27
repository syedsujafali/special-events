import { SERVICES_HERO } from "@/data/servicesContent";

export function ServicesHero() {
  return (
    <section className="border-b border-[#E8EEE9] bg-white pt-32 pb-12 sm:pt-36 sm:pb-14">
      <div className="mx-auto max-w-6xl space-y-4 px-5 sm:px-8">
        <h1 className="font-[family-name:var(--font-jakarta)] text-4xl font-bold tracking-tight text-[#171A18] sm:text-5xl">
          {SERVICES_HERO.title}
        </h1>
        <span
          className="block h-1 w-14 rounded-full bg-[#79B984]"
          aria-hidden="true"
        />
        <p className="max-w-2xl font-sans text-base leading-relaxed text-[#47504A] sm:text-lg">
          {SERVICES_HERO.intro}
        </p>
      </div>
    </section>
  );
}
