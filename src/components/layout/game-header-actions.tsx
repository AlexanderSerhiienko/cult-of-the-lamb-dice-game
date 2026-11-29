import { Button } from "@/components/ui/button";

type GameHeaderActionsProps = {
  onStartGame: () => void;
  onResetGame: () => void;
  isResetDisabled: boolean;
};

export function GameHeaderActions({
  onStartGame,
  onResetGame,
  isResetDisabled,
}: GameHeaderActionsProps) {
  return (
    <div className="flex items-center gap-2.5">
      <Button size="sm" variant="primary" onClick={onStartGame}>
        New game
      </Button>
      <Button size="sm" onClick={onResetGame} disabled={isResetDisabled}>
        Reset
      </Button>
    </div>
  );
}
