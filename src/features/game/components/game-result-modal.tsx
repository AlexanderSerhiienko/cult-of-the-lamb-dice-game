import type { ReactNode } from "react";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";

type GameResultModalProps = {
  isOpen: boolean;
  resultText: string;
  playerScore: number;
  botScore: number;
  onRematch: () => void;
  onClose: () => void;
  actionLabel?: string;
  actionHref?: string;
  secondaryActionLabel?: string;
  secondaryActionHref?: string;
  details?: ReactNode;
};

export function GameResultModal({
  isOpen,
  resultText,
  playerScore,
  botScore,
  onRematch,
  onClose,
  actionLabel = "Rematch",
  actionHref,
  secondaryActionLabel,
  secondaryActionHref,
  details,
}: GameResultModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <h2 className="text-xl font-bold text-violet-200">{resultText}</h2>
      <p className="mt-2 text-sm text-slate-300">
        Final score: {playerScore} - {botScore}
      </p>
      {details ? <div className="mt-4">{details}</div> : null}
      <div className="mt-4 space-y-3">
        {actionHref ? (
          <Button href={actionHref} variant="primary" fullWidth>
            {actionLabel}
          </Button>
        ) : (
          <Button onClick={onRematch} variant="primary" fullWidth>
            {actionLabel}
          </Button>
        )}

        {secondaryActionHref ? (
          <Button href={secondaryActionHref} fullWidth>
            {secondaryActionLabel}
          </Button>
        ) : null}
      </div>
    </Modal>
  );
}
