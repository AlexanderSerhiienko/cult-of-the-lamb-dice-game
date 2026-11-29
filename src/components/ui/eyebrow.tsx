import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

/** A small italic label above a block: "Room code", "Players · 2 / 2". */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cx("text-[15px] leading-none text-bone-2 italic", className)}>{children}</p>;
}
