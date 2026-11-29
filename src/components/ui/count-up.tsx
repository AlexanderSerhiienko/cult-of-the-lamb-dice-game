import type { CSSProperties } from "react";
import { cx } from "@/lib/cx";

type CountUpProps = {
  value: number;
  className?: string;
};

/*
 * A number that counts to its new value when it changes (the `.count-up` CSS in globals.css).
 * The visible digits are drawn by CSS; the real value stays in the DOM for screen readers.
 */
export function CountUp({ value, className }: CountUpProps) {
  return (
    <span className={cx("tabular-nums", className)}>
      <span className="sr-only">{value}</span>
      <span aria-hidden className="count-up" style={{ "--count": value } as CSSProperties} />
    </span>
  );
}
