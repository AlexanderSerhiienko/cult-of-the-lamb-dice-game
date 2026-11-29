import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

type SectionTitleProps = {
  children: ReactNode;
  as?: "h2" | "h3";
  className?: string;
};

/** Pirata One heading for a panel or card: 24px on phones, 40px on desktop. */
export function SectionTitle({ children, as: Tag = "h2", className }: SectionTitleProps) {
  return (
    <Tag
      className={cx("font-disp text-2xl leading-[1.05] md:text-[40px] md:leading-none", className)}
    >
      {children}
    </Tag>
  );
}
