import { Sunburst } from "@/components/art/sunburst";
import type { DieValue } from "@/features/game/core/types";
import { Die, EmptyDie } from "@/features/game/components/die";
import { TurnTimerRing } from "@/features/game/components/table/turn-timer-ring";
import { formatClock } from "@/hooks/use-elapsed-seconds";

export type TrayView = {
  /** Die shown in the tray; on phones only your own die is shown here. */
  die: DieValue | null;
  /** On phones the opponent's die sits in their bar, not in the tray. */
  rolledByOpponent: boolean;
  /** Desktop caption above the die: "You rolled", "Bot rolled". */
  caption: string;
  /** Desktop hint under the die: "Choose a column", "Bot is thinking...". */
  hint: string;
  /** The opponent is about to roll (the bot thinking): the empty tray's sun turns. */
  awaitingRoll?: boolean;
  timer?: { secondsLeft: number; totalSeconds: number } | null;
};

export function DieTray({
  die,
  rolledByOpponent,
  caption,
  hint,
  awaitingRoll = false,
  timer,
}: TrayView) {
  const showDieOnPhone = die !== null && !rolledByOpponent;

  return (
    <div className="flex flex-col items-center gap-1">
      <span className="hidden text-xl lg:block">{caption}</span>
      <div className="relative grid size-[110px] place-items-center lg:size-[260px]">
        <Sunburst faded={die === null} spinning={awaitingRoll && die === null} />
        {timer ? <TurnTimerRing {...timer} /> : null}
        <span className="relative z-[1] grid place-items-center">
          {die !== null ? (
            <span className={showDieOnPhone ? "contents" : "hidden lg:contents"}>
              <Die key={die} value={die} size="tray" className="animate-roll-reveal" />
            </span>
          ) : null}
          <EmptyDie
            size="tray"
            className={die === null ? "block" : showDieOnPhone ? "hidden" : "block lg:hidden"}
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
      <span className="mt-5 hidden text-[19px] lg:block">{hint}</span>
    </div>
  );
}
