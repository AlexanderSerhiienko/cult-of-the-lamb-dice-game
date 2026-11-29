import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cx } from "@/lib/cx";

export type ButtonVariant = "primary" | "secondary" | "quiet";
/** `banner`: full size on the phone, small on desktop (an action inside a status banner). */
export type ButtonSize = "md" | "sm" | "banner";

type ButtonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Renders a link instead of a button. Ignored while disabled. */
  href?: string;
  icon?: ReactNode;
  fullWidth?: boolean;
  disabled?: boolean;
  className?: string;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "disabled" | "className">;

/*
 * Phone: IM Fell, thin outline. Desktop (md): Pirata One with a solid offset shadow
 * that the button "presses into" when clicked. Disabled buttons are hatched.
 */
const BASE_CLASS =
  "inline-flex shrink-0 select-none items-center justify-center gap-2.5 whitespace-nowrap leading-none transition-[background-color,box-shadow,translate]";

const SIZE_CLASS: Record<ButtonSize, string> = {
  md: "h-[50px] px-5 text-[19px] tracking-[0.01em] md:h-[52px] md:px-7 md:text-2xl md:tracking-[0.04em]",
  sm: "h-[38px] px-3 text-base md:h-10 md:px-4 md:text-[19px] md:tracking-[0.04em]",
  banner: "h-[50px] px-5 text-[19px] tracking-[0.01em] md:h-10 md:px-4 md:tracking-[0.04em]",
};

const FRAME_CLASS = "border-[1.5px] font-body md:border-2 md:font-disp";

const SHADOW_CLASS: Record<ButtonSize, string> = {
  md: "md:shadow-offset",
  sm: "md:shadow-offset-sm",
  banner: "md:shadow-offset-sm",
};

const PRESS_CLASS =
  "cursor-pointer md:active:translate-x-[3px] md:active:translate-y-[3px] md:active:shadow-none";

const FILL_CLASS: Record<Exclude<ButtonVariant, "quiet">, string> = {
  primary: "border-bone bg-red text-lite hover:bg-red-deep",
  secondary: "border-bone bg-plate text-bone hover:bg-plate-raised",
};

const DISABLED_FILL_CLASS = "cursor-not-allowed border-line-dim bg-plate hatch-fill text-ash";

/* A text link styled as an action: no frame, no shadow. */
const QUIET_CLASS =
  "h-[38px] px-1 font-body text-base underline underline-offset-4 md:px-2 md:text-[17px]";

export function getButtonClassName({
  variant = "secondary",
  size = "md",
  fullWidth = false,
  disabled = false,
  className,
}: Pick<ButtonProps, "variant" | "size" | "fullWidth" | "disabled" | "className">) {
  const variantClass =
    variant === "quiet"
      ? cx(
          QUIET_CLASS,
          disabled ? "cursor-not-allowed text-ash" : "cursor-pointer text-bone hover:text-lite",
        )
      : cx(
          SIZE_CLASS[size],
          FRAME_CLASS,
          disabled ? DISABLED_FILL_CLASS : cx(FILL_CLASS[variant], SHADOW_CLASS[size], PRESS_CLASS),
        );

  return cx(BASE_CLASS, variantClass, fullWidth && "w-full", className);
}

export function Button({
  children,
  variant,
  size,
  href,
  icon,
  fullWidth,
  disabled = false,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  const resolvedClassName = getButtonClassName({ variant, size, fullWidth, disabled, className });
  const content = (
    <>
      {icon}
      {children}
    </>
  );

  if (href && !disabled) {
    return (
      <Link href={href} className={resolvedClassName}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} disabled={disabled} className={resolvedClassName} {...props}>
      {content}
    </button>
  );
}
