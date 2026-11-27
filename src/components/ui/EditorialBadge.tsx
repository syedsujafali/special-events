interface EditorialBadgeProps {
  label: string;
  variant?: "green" | "neutral" | "outline";
}

export function EditorialBadge({
  label,
  variant = "green",
}: EditorialBadgeProps) {
  const styles = {
    green: "bg-[#E8EEE9] text-[#277A4B] border border-[#B9DFC1]",
    neutral: "bg-[#F6F8F5] text-[#47504A] border border-[#E8EEE9]",
    outline: "bg-transparent text-[#277A4B] border border-[#79B984]",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium tracking-wide ${styles[variant]}`}
    >
      {label}
    </span>
  );
}
