"use client";

import { GAME_MODE } from "@/features/game/core/types";
import type { GameMode } from "@/features/game/core/types";
import { GameResultModal } from "@/features/game/components/game-result-modal";
import { GameTable } from "@/features/game/components/table/game-table";
import { useBotTurnEffect } from "@/features/game/hooks/use-bot-turn-effect";
import { useGamePageViewModel } from "@/features/game/hooks/use-game-page-viewmodel";
import { useMatchReportEffect } from "@/features/game/hooks/use-match-report-effect";
import { getResultCopy } from "@/features/game/result-copy";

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
    outcome,
    isLocal,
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
      {outcome ? (
        <GameResultModal
          {...getResultCopy({
            result: outcome,
            myScore: me.total,
            opponentScore: opponent.total,
            opponentName: isLocal ? opponent.name : "the bot",
            local: isLocal ? { myName: me.name } : undefined,
          })}
          eyebrow={modeView.detail ? `${modeView.title} · ${modeView.detail}` : modeView.title}
          scores={[
            { name: me.name, score: me.total },
            { name: opponent.name, score: opponent.total },
          ]}
          primaryAction={{ label: "Rematch", onClick: rematch }}
          secondaryAction={{ label: "Main menu", href: "/" }}
          onClose={rematch}
        />
      ) : null}
    </GameTable>
  );
}
