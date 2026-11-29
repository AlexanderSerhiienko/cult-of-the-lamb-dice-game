import type { ElementType, ReactNode } from "react";
import { cx } from "@/lib/cx";

type PanelProps = {
  children: ReactNode;
  as?: ElementType;
  /** Greyed out and hatched, e.g. an action that needs sign-in first. */
  disabled?: boolean;
  /** Red outline and red shadow: the selected or active block. */
  selected?: boolean;
  /** `false`: no outline or padding on the phone, where the block reads as plain page content. */
  framedOnPhone?: boolean;
  className?: string;
};

const DESKTOP_CLASS = "relative md:border-2 md:px-8 md:py-7 md:hatch-shadow";

function getStateClass(disabled: boolean, selected: boolean) {
  if (selected) {
    return "border-red bg-plate md:border-[3px] md:hatch-shadow-red";
  }
  if (disabled) {
    return "border-line-dim bg-plate-calm text-bone-2 hatch-cover md:bg-plate";
  }
  return "border-line-calm bg-plate-calm md:border-bone md:bg-plate";
}

/* A raised block: thin calm outline on the phone, heavy outline with a hatched paper shadow on desktop. */
export function Panel({
  children,
  as: Component = "div",
  disabled = false,
  selected = false,
  framedOnPhone = true,
  className,
}: PanelProps) {
  return (
    <Component
      className={cx(
        DESKTOP_CLASS,
        framedOnPhone
          ? cx("p-4", selected ? "border-2" : "border-[1.5px]", getStateClass(disabled, selected))
          : "md:border-bone md:bg-plate",
        className,
      )}
    >
      {children}
    </Component>
  );
}
