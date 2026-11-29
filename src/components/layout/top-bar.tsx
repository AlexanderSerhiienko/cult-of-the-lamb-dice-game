import type { ReactNode } from "react";

type TopBarProps = {
  left?: ReactNode;
  center?: ReactNode;
  right?: ReactNode;
};

/** The row at the top of a screen: back/brand on the left, mode or status in the middle, account or controls on the right. */
export function TopBar({ left, center, right }: TopBarProps) {
  return (
    <header className="grid h-14 shrink-0 grid-cols-[1fr_auto_1fr] items-center gap-3 md:h-20 md:px-5">
      <div className="flex min-w-0 items-center gap-3 justify-self-start">{left}</div>
      <div className="flex min-w-0 items-center justify-center">{center}</div>
      <div className="flex min-w-0 items-center gap-2.5 justify-self-end">{right}</div>
    </header>
  );
}
