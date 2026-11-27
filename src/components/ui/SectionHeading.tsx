import Link from "next/link";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  actionLabel,
  actionHref,
  align = "left",
  tone = "dark",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isLight = tone === "light";

  return (
    <div
      className={`flex flex-col gap-4 ${
        isCenter ? "mx-auto max-w-2xl items-center text-center" : "md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div className={isCenter ? "space-y-3" : "max-w-2xl space-y-3"}>
        {eyebrow && (
          <p
            className={`text-xs font-semibold tracking-[0.16em] uppercase ${
              isLight ? "text-[#B9DFC1]" : "text-[#277A4B]"
            }`}
          >
            {eyebrow}
          </p>
        )}
        <h2
          className={`font-serif text-3xl leading-tight font-semibold tracking-tight sm:text-4xl ${
            isLight ? "text-white" : "text-[#171A18]"
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`text-base leading-relaxed sm:text-lg ${
              isLight ? "text-[#E8EEE9]" : "text-[#47504A]"
            }`}
          >
            {description}
          </p>
        )}
      </div>

      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className={`inline-flex shrink-0 items-center gap-2 border-b pb-1 text-sm font-medium transition-colors ${
            isLight
              ? "border-[#B9DFC1] text-white hover:border-white hover:text-[#B9DFC1]"
              : "border-[#277A4B] text-[#277A4B] hover:border-[#171A18] hover:text-[#171A18]"
          }`}
        >
          <span>{actionLabel}</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          >
            <path
              d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      )}
    </div>
  );
}
