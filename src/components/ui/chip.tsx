import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

type ChipProps = {
  children: ReactNode;
  /** `solid` is red and glows (live state: "Your turn"); `outline` is a quiet label ("You", "Proposed"). */
  variant?: "solid" | "outline";
  className?: string;
};

export function Chip({ children, variant = "solid", className }: ChipProps) {
  return (
    <span
      className={cx(
        "inline-flex h-[22px] shrink-0 items-center px-[9px] text-[11px] leading-none tracking-[0.12em] whitespace-nowrap uppercase",
        variant === "solid" ? "animate-ember bg-red text-lite" : "border border-line text-bone-2",
        className,
      )}
    >
      {children}
    </span>
  );
}
