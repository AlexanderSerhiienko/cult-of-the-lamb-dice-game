import { Sunburst } from "@/components/art/sunburst";
import type { DieValue } from "@/features/game/core/types";
import { Die } from "@/features/game/components/die";
import { TurnTimerRing } from "@/features/game/components/table/turn-timer-ring";
import { cx } from "@/lib/cx";

export type TrayView = {
  /** Die shown in the tray; on phones only your own die is shown here. */
  die: DieValue | null;
  /** On phones the opponent's die sits in their bar, not in the tray. */
  rolledByOpponent: boolean;
  /** Desktop caption above the die: "You rolled", "Bot rolled". */
  caption: string;
  /** Desktop hint under the die: "Choose a column", "Bot is thinking...". */
  hint: string;
  timer?: { secondsLeft: number; totalSeconds: number } | null;
};

function formatClock(seconds: number) {
  return `0:${String(Math.max(0, seconds)).padStart(2, "0")}`;
}

export function DieTray({ die, rolledByOpponent, caption, hint, timer }: TrayView) {
  const showDieOnPhone = die !== null && !rolledByOpponent;

  return (
    <div className="flex flex-col items-center gap-1">
      <span className="hidden text-xl italic lg:block">{caption}</span>
      <div className="relative grid size-[110px] place-items-center lg:size-[260px]">
        <Sunburst faded={die === null} />
        {timer ? <TurnTimerRing {...timer} /> : null}
        <span className="relative z-[1] grid place-items-center">
          {die !== null ? (
            <span className={showDieOnPhone ? "contents" : "hidden lg:contents"}>
              <Die key={die} value={die} size="tray" className="animate-roll-reveal" />
            </span>
          ) : null}
          <span
            aria-hidden
            className={cx(
              "size-[46px] rounded-lg border-2 border-dashed border-line lg:size-24 lg:rounded-[10px]",
              die === null ? "block" : showDieOnPhone ? "hidden" : "block lg:hidden",
            )}
          />
        </span>
        {timer ? (
          <span
            role="timer"
            aria-label={`${timer.secondsLeft} seconds left`}
            className="absolute bottom-0 left-1/2 z-[2] -translate-x-1/2 rounded-lg bg-soot px-1.5 pb-0.5 text-base leading-none text-red-text lg:-bottom-[18px] lg:bg-transparent lg:px-0 lg:font-disp lg:text-2xl"
          >
            {formatClock(timer.secondsLeft)}
          </span>
        ) : null}
      </div>
      <span className="mt-5 hidden text-[19px] italic lg:block">{hint}</span>
    </div>
  );
}
