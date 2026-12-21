import React from "react";

interface BrandMarkProps {
  variant?: "light" | "dark";
  size?: "sm" | "md";
  showWordmark?: boolean;
  className?: string;
}

export function BrandMark({
  variant = "light",
  size = "md",
  showWordmark = true,
  className = "",
}: BrandMarkProps) {
  const boxSize = size === "sm" ? "w-8 h-8 rounded-[10px]" : "w-9 h-9 rounded-[11px]";
  const wordSize = size === "sm" ? "text-[19px]" : "text-[22px]";

  const borderClass =
    variant === "dark"
      ? "border border-white/15"
      : "border border-ink/10";

  const wordColor = variant === "dark" ? "text-white" : "text-ink";
  const dotColor = variant === "dark" ? "text-lime" : "text-cricket";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <img
        src="/kirkit.webp"
        alt="Kirkit logo"
        className={`${boxSize} ${borderClass} object-cover shrink-0 shadow-[0_2px_8px_rgba(16,46,38,0.16)]`}
      />
      {showWordmark && (
        <span
          className={`${wordSize} font-extrabold tracking-[-0.045em] leading-none ${wordColor}`}
        >
          kirkit
          <span className={dotColor}>.</span>
        </span>
      )}
    </span>
  );
}
