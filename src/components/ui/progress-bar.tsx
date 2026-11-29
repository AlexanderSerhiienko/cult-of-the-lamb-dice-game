import { cx } from "@/lib/cx";

type ProgressBarProps = {
  /** 0 to 100. */
  percent: number;
  label: string;
  size?: "sm" | "lg";
  className?: string;
};

export function ProgressBar({ percent, label, size = "sm", className }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, percent));

  return (
    <span
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(clamped)}
      className={cx(
        "relative inline-block shrink-0 border-bone",
        size === "sm" ? "h-[7px] w-[90px] border" : "h-3 w-full border-[1.5px]",
        className,
      )}
    >
      <span className="absolute inset-y-0 left-0 bg-red" style={{ width: `${clamped}%` }} />
    </span>
  );
}
