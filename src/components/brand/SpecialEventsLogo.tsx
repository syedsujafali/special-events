import Image from "next/image";

interface SpecialEventsLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeMap = {
  sm: "h-14 w-auto",
  md: "h-20 w-auto",
  lg: "h-24 w-auto",
};

export function SpecialEventsLogo({
  size = "md",
  className = "",
}: SpecialEventsLogoProps) {
  return (
    <Image
      src="/images/logo.png"
      alt="Special Events Channel"
      width={360}
      height={112}
      priority
      className={`${sizeMap[size]} object-contain ${className}`}
    />
  );
}
