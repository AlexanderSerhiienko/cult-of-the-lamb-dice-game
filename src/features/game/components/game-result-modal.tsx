import { useId, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { ResultArt, type MatchOutcome } from "@/features/game/components/result-art";
import { cx } from "@/lib/cx";

export type ResultAction = {
  label: string;
  href?: string;
  onClick?: () => void;
};

export type ResultSide = {
  name: string;
  score: number;
};

type GameResultModalProps = {
  outcome: MatchOutcome;
  /** "Victory", "Defeat", "Draw", "Player 1 wins". */
  title: string;
  /** Mode line above the art: "vs Bot · Hard", "Ranked 1v1". */
  eyebrow: string;
  /** "You outscored the bot by 31." */
  summary: string;
  /** Left: you (or Player 1); right: the opponent. */
  scores: [ResultSide, ResultSide];
  primaryAction: ResultAction;
  secondaryAction?: ResultAction;
  /** Extra block under the score, e.g. the ranked MMR change. */
  details?: ReactNode;
  onClose: () => void;
};

function ActionButton({ action, primary }: { action: ResultAction; primary: boolean }) {
  return (
    <Button
      variant={primary ? "primary" : "secondary"}
      href={action.href}
      onClick={action.onClick}
      className="w-full md:w-auto"
    >
      {action.label}
    </Button>
  );
}

function ScoreSide({ side, lost }: { side: ResultSide; lost: boolean }) {
  return (
    <div aria-hidden className="flex min-w-24 flex-col items-center gap-1.5 md:min-w-[120px]">
      <span className="max-w-32 truncate text-[17px] text-bone-2 italic">{side.name}</span>
      <b
        className={cx(
          "font-disp text-[64px] leading-[0.9] font-normal md:text-[84px]",
          lost && "text-ash",
        )}
      >
        {side.score}
      </b>
    </div>
  );
}

export function GameResultModal({
  outcome,
  title,
  eyebrow,
  summary,
  scores,
  primaryAction,
  secondaryAction,
  details,
  onClose,
}: GameResultModalProps) {
  const titleId = useId();
  const [left, right] = scores;
  const loserSide = left.score === right.score ? null : left.score < right.score ? 0 : 1;

  return (
    <Modal isOpen onClose={onClose} labelledBy={titleId}>
      <p className="text-[17px] text-bone-2 italic">{eyebrow}</p>
      <ResultArt outcome={outcome} />
      <h2 id={titleId} className="font-disp text-[46px] leading-none font-normal md:text-[64px]">
        {title}
      </h2>
      <p className="text-[17px] leading-snug text-bone-2 italic md:text-[19px]">{summary}</p>

      <div className="flex items-end gap-[18px] md:gap-[34px]">
        <p className="sr-only">
          Final score: {left.score} - {right.score}
        </p>
        <ScoreSide side={left} lost={loserSide === 0} />
        <i aria-hidden className="pb-[18px] text-3xl text-ash not-italic">
          &ndash;
        </i>
        <ScoreSide side={right} lost={loserSide === 1} />
      </div>

      {details}

      <div className="mt-2 flex w-full flex-col gap-2.5 md:w-auto md:flex-row md:gap-[18px]">
        <ActionButton action={primaryAction} primary />
        {secondaryAction ? <ActionButton action={secondaryAction} primary={false} /> : null}
      </div>
    </Modal>
  );
}
