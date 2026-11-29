import type { ReactNode } from "react";
import { Avatar } from "@/components/ui/avatar";
import { Chip } from "@/components/ui/chip";
import { CountUp } from "@/components/ui/count-up";
import type { DieValue } from "@/features/game/core/types";
import { Die } from "@/features/game/components/die";
import { cx } from "@/lib/cx";

export type SeatView = {
  name: string;
  /** Avatar text when the first letter is not right ("1", "2"). */
  initial?: string;
  /** Second line: difficulty, MMR, "You", "To move"… */
  detail?: ReactNode;
  /** Filled avatar: you, or the player to move in a local game. */
  highlighted: boolean;
  /**
   * Status chip next to the name: "Your turn", "Thinking", "Offline". Wide desktop only (xl): below that
   * the board column is too narrow for name and chip, and the filled avatar already marks the turn.
   */
  chip?: string;
  total: number;
};

type PlayerBarProps = SeatView & {
  /** Phone only: the opponent's rolled die sits in their bar instead of the tray. */
  rolledDie?: DieValue | null;
  className?: string;
};

export function PlayerBar({
  name,
  initial,
  detail,
  highlighted,
  chip,
  total,
  rolledDie,
  className,
}: PlayerBarProps) {
  return (
    <div
      className={cx(
        "flex h-[46px] items-center gap-2.5 border-b border-line pb-1.5 lg:h-auto lg:gap-[18px] lg:border-b-4 lg:border-double lg:border-bone lg:pb-3",
        className,
      )}
    >
      <Avatar name={name} initial={initial} filled={highlighted} size="lg" />
      <div className="flex min-w-0 flex-col gap-px lg:gap-[3px]">
        <span className="flex items-center gap-2 font-disp text-[22px] leading-[1.1] lg:gap-2.5 lg:text-[34px]">
          <span className="truncate">{name}</span>
          {chip ? (
            <span className="hidden xl:inline-flex">
              <Chip>{chip}</Chip>
            </span>
          ) : null}
        </span>
        {detail ? (
          <span className="flex items-center gap-2 truncate text-[15px] leading-[1.05] text-bone-2 lg:gap-2.5 lg:text-[17px] lg:leading-tight">
            {detail}
          </span>
        ) : null}
      </div>
      {rolledDie ? (
        <span className="ml-auto lg:hidden">
          <Die value={rolledDie} size="mini" />
        </span>
      ) : null}
      <div
        className={cx(
          "flex items-baseline gap-2 leading-none lg:flex-col lg:items-end lg:gap-0",
          !rolledDie && "ml-auto",
          rolledDie && "lg:ml-auto",
        )}
      >
        <span className="text-[13px] lg:text-[15px]">Total</span>
        <b className="font-disp text-[38px] font-normal lg:text-6xl">
          <CountUp value={total} />
        </b>
      </div>
    </div>
  );
}
