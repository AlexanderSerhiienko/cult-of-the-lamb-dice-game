import { Sunburst } from "@/components/art/sunburst";
import { Die } from "@/features/game/components/die";
import type { DieValue } from "@/features/game/core/types";
import { cx } from "@/lib/cx";

type DieInSunProps = {
  /** `null`: an empty dashed slot (nothing played yet). */
  value: DieValue | null;
  /** Slow rotation while something is loading (searching, joining). */
  spinning?: boolean;
  size?: "md" | "lg";
};

/** A die in the middle of a sunburst: the picture for waiting and empty states. */
export function DieInSun({ value, spinning = false, size = "md" }: DieInSunProps) {
  return (
    <span
      aria-hidden
      className={cx(
        "relative grid shrink-0 place-items-center",
        size === "md" ? "size-[150px]" : "size-[170px]",
      )}
    >
      <Sunburst spinning={spinning} />
      {value === null ? (
        <span className="relative size-[50px] rounded-lg border-2 border-dashed border-line md:size-[58px]" />
      ) : (
        <span className="relative">
          <Die value={value} size="choice" />
        </span>
      )}
    </span>
  );
}
