"use client";

import { GAME_MODE } from "@/features/game/core/types";
import type { GameMode } from "@/features/game/core/types";
import { GameResultModal } from "@/features/game/components/game-result-modal";
import { GameTable } from "@/features/game/components/table/game-table";
import { useBotTurnEffect } from "@/features/game/hooks/use-bot-turn-effect";
import { useGamePageViewModel } from "@/features/game/hooks/use-game-page-viewmodel";
import { useMatchReportEffect } from "@/features/game/hooks/use-match-report-effect";

type GamePageContentProps = {
  mode: GameMode;
};

export function GamePageContent({ mode }: GamePageContentProps) {
  const {
    phase,
    mode: modeView,
    me,
    opponent,
    tray,
    turnLine,
    placement,
    resultText,
    seatScores,
    rematch,
    botMove,
  } = useGamePageViewModel();

  useBotTurnEffect({ phase, botMove, enabled: mode === GAME_MODE.PVB });
  useMatchReportEffect();

  return (
    <GameTable
      mode={modeView}
      opponent={opponent}
      me={me}
      tray={tray}
      turnLine={turnLine}
      placement={placement}
      back={{ label: "Menu", href: "/" }}
    >
      {resultText ? (
        <GameResultModal
          isOpen
          resultText={resultText}
          playerScore={seatScores.seat1}
          botScore={seatScores.seat2}
          onRematch={rematch}
          onClose={rematch}
          secondaryActionLabel="Back to menu"
          secondaryActionHref="/"
        />
      ) : null}
    </GameTable>
  );
}
