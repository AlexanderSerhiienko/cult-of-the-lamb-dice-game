import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cx } from "@/lib/cx";

type IconButtonProps = {
  icon: ReactNode;
  /** Accessible name. Shown next to the icon from `md` up when `showLabelOnDesktop` is set. */
  label: string;
  showLabelOnDesktop?: boolean;
  href?: string;
  className?: string;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className">;

const BASE_CLASS =
  "inline-flex size-11 shrink-0 cursor-pointer items-center justify-center gap-1.5 border-[1.5px] border-bone bg-plate text-bone transition-[background-color,box-shadow,translate] hover:bg-plate-raised md:border-2 md:shadow-offset-sm md:active:translate-x-[2px] md:active:translate-y-[2px] md:active:shadow-none disabled:cursor-not-allowed disabled:border-line-dim disabled:text-ash";

const WITH_LABEL_CLASS =
  "md:w-auto md:pr-4 md:pl-2.5 md:font-disp md:text-xl md:leading-none md:tracking-[0.05em]";

export function IconButton({
  icon,
  label,
  showLabelOnDesktop = false,
  href,
  className,
  type = "button",
  ...props
}: IconButtonProps) {
  const resolvedClassName = cx(BASE_CLASS, showLabelOnDesktop && WITH_LABEL_CLASS, className);
  const content = (
    <>
      {icon}
      {showLabelOnDesktop ? (
        <span aria-hidden className="hidden whitespace-nowrap md:inline">
          {label}
        </span>
      ) : null}
    </>
  );

  if (href) {
    return (
      <Link href={href} aria-label={label} className={resolvedClassName}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} aria-label={label} className={resolvedClassName} {...props}>
      {content}
    </button>
  );
}
