import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

type BannerProps = {
  children: ReactNode;
  /**
   * A big red number at the end of the message, e.g. a countdown. It is hidden from screen readers so a
   * ticking value does not make the live region re-announce every second; the message says what it means.
   */
  emphasis?: ReactNode;
  /** A small action on the right, e.g. "Return to match". */
  action?: ReactNode;
  /** Desktop width: fit the message (default) or fill the row, e.g. above the menu cards. */
  fullWidth?: boolean;
};

/* A status line with a red left edge. In a game it takes the place of the mode label. */
export function Banner({ children, emphasis, action, fullWidth = false }: BannerProps) {
  return (
    <div
      role="status"
      className={cx(
        "flex min-h-10 w-full items-center gap-2.5 border-[1.5px] border-l-[6px] border-bone border-l-red bg-plate px-2.5 py-1.5 text-[15px] italic md:min-h-12 md:gap-3.5 md:border-l-8 md:px-4 md:text-[17px]",
        fullWidth ? "md:w-full" : "md:w-auto",
      )}
    >
      <span className="min-w-0 flex-1">{children}</span>
      {emphasis !== undefined ? (
        <b
          aria-hidden
          className="font-disp text-[19px] leading-none font-normal text-red-text not-italic md:text-[22px]"
        >
          {emphasis}
        </b>
      ) : null}
      {action}
    </div>
  );
}
