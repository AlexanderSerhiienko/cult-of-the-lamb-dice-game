import { cx } from "@/lib/cx";

type RankBadgeProps = {
  rank: string;
  size?: "sm" | "md";
  className?: string;
};

const SIZE_CLASS = {
  sm: "h-[18px] px-1.5 text-xs",
  md: "h-[22px] px-2 text-sm",
} as const;

/** The rank name in an outlined box ("Bronze"). */
export function RankBadge({ rank, size = "md", className }: RankBadgeProps) {
  return (
    <b
      className={cx(
        "inline-flex shrink-0 items-center border-[1.5px] border-bone leading-none font-normal tracking-[0.06em] whitespace-nowrap text-bone",
        SIZE_CLASS[size],
        className,
      )}
    >
      {rank}
    </b>
  );
}
