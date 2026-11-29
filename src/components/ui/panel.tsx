import type { ElementType, ReactNode } from "react";
import { cx } from "@/lib/cx";

type PanelProps = {
  children: ReactNode;
  as?: ElementType;
  /** Greyed out and hatched, e.g. an action that needs sign-in first. */
  disabled?: boolean;
  /** Red outline and red shadow: the selected or active block. */
  selected?: boolean;
  className?: string;
};

/* A raised block: thin calm outline on the phone, heavy outline with a hatched paper shadow on desktop. */
export function Panel({
  children,
  as: Component = "div",
  disabled = false,
  selected = false,
  className,
}: PanelProps) {
  return (
    <Component
      className={cx(
        "relative p-4 md:px-8 md:py-7 md:hatch-shadow",
        selected
          ? "border-2 border-red bg-plate md:border-[3px] md:hatch-shadow-red"
          : "border-[1.5px] md:border-2",
        !selected && !disabled && "border-line-calm bg-plate-calm md:border-bone md:bg-plate",
        disabled && "border-line-dim bg-plate-calm text-bone-2 hatch-cover md:bg-plate",
        className,
      )}
    >
      {children}
    </Component>
  );
}
