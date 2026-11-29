import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

type BannerProps = {
  children: ReactNode;
  /** A big red number at the end of the message, e.g. a countdown. */
  emphasis?: ReactNode;
  /** A small action on the right, e.g. "Return to match". */
  action?: ReactNode;
  className?: string;
};

/* A status line with a red left edge. In a game it takes the place of the mode label. */
export function Banner({ children, emphasis, action, className }: BannerProps) {
  return (
    <div
      role="status"
      className={cx(
        "flex min-h-10 w-full items-center gap-2.5 border-[1.5px] border-l-[6px] border-bone border-l-red bg-plate px-2.5 py-1.5 text-[15px] italic md:min-h-12 md:w-auto md:gap-3.5 md:border-l-8 md:px-4 md:text-[17px]",
        className,
      )}
    >
      <span className="min-w-0 flex-1">{children}</span>
      {emphasis !== undefined ? (
        <b className="font-disp text-[19px] leading-none font-normal text-red-text not-italic md:text-[22px]">
          {emphasis}
        </b>
      ) : null}
      {action}
    </div>
  );
}
