"use client";

import { useEffect } from "react";
import { GAME_STATUS } from "@/features/game/core/types";
import type { GameMode } from "@/features/game/core/types";
import { GamePageContent } from "@/features/game/components/game-page-content";
import { useGameStore } from "@/features/game/store/use-game-store";

type GameModePageProps = {
  mode: GameMode;
};

export function GameModePage({ mode }: GameModePageProps) {
  const gameMode = useGameStore((state) => state.gameMode);
  const setGameMode = useGameStore((state) => state.setGameMode);
  const resetGame = useGameStore((state) => state.resetGame);
  const startGame = useGameStore((state) => state.startGame);
  const status = useGameStore((state) => state.status);

  useEffect(() => {
    if (gameMode !== mode) {
      setGameMode(mode);
      resetGame();
      return;
    }

    // Entering a game screen starts a match straight away; "Rematch" starts the next one.
    if (status === GAME_STATUS.IDLE) {
      startGame();
    }
  }, [gameMode, mode, resetGame, setGameMode, startGame, status]);

  if (gameMode !== mode) {
    return null;
  }

  return <GamePageContent mode={mode} />;
}
