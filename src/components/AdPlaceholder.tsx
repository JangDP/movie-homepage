type AdPlaceholderProps = {
  label?: string;
  className?: string;
};

export function AdPlaceholder({
  label = "Google AdSense placement",
  className = "",
}: AdPlaceholderProps) {
  return (
    <aside
      className={`flex min-h-28 items-center justify-center rounded-lg border border-dashed border-[#d8d0bf] bg-[#fffdf8]/70 p-6 text-center text-sm text-[#a79e8e] ${className}`}
      aria-label={label}
    >
      {label}
    </aside>
  );
}
