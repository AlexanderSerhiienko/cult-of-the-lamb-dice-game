import type { ElementType, ReactNode } from "react";
import { cx } from "@/lib/cx";

type PanelProps = {
  children: ReactNode;
  as?: ElementType;
  /** Greyed out and hatched, e.g. an action that needs sign-in first. */
  disabled?: boolean;
  /** `false`: no outline or padding on the phone, where the block reads as plain page content. */
  framedOnPhone?: boolean;
  /** `false`: no inner padding, for content that runs to the frame (tabs, lists with their own rows). */
  padded?: boolean;
  className?: string;
};

/* Desktop: heavy outline (bone, dim while disabled) with a hatched paper shadow. */
const DESKTOP_CLASS = "relative md:border-2 md:bg-plate md:hatch-shadow";

/* Phone: one thin calm outline, or the dimmer hatched look while disabled. */
const PHONE_CLASS = {
  enabled: "border-[1.5px] border-line-calm bg-plate-calm",
  disabled: "border-[1.5px] border-line-dim bg-plate-calm",
};

/* A raised block: thin calm outline on the phone, heavy outline with a hatched paper shadow on desktop. */
export function Panel({
  children,
  as: Component = "div",
  disabled = false,
  framedOnPhone = true,
  padded = true,
  className,
}: PanelProps) {
  return (
    <Component
      className={cx(
        DESKTOP_CLASS,
        padded && "md:px-8 md:py-7",
        framedOnPhone && PHONE_CLASS[disabled ? "disabled" : "enabled"],
        framedOnPhone && padded && "p-4",
        disabled ? "text-bone-2 hatch-cover md:border-line-dim" : "md:border-bone",
        className,
      )}
    >
      {children}
    </Component>
  );
}
