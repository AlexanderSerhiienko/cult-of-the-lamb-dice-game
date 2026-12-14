"use client";

import { useSession } from "next-auth/react";
import { getAvailableColumns } from "@/features/game/core/rules";
import { GAME_MODE, GAME_PHASE, GAME_RESULT, PLAYER } from "@/features/game/core/types";
import type { BotDifficulty, GameWinner } from "@/features/game/core/types";
import type { MatchOutcome } from "@/features/game/components/result-art";
import type { TablePlacement, TableSeat } from "@/features/game/components/table/game-table";
import type { ModeView } from "@/features/game/components/table/mode-label";
import type { TrayView } from "@/features/game/components/table/die-tray";
import { useColumnScan } from "@/features/game/hooks/use-column-scan";
import { useGameStore } from "@/features/game/store/use-game-store";

export const DIFFICULTY_LABEL: Record<BotDifficulty, string> = {
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
  expert: "Expert",
};

function toOutcome(winner: GameWinner | null): MatchOutcome | null {
  switch (winner) {
    case PLAYER.PLAYER:
      return "win";
    case PLAYER.BOT:
      return "loss";
    case GAME_RESULT.DRAW:
      return "draw";
    default:
      return null;
  }
}

/**
 * Table data for the games played on this device (vs bot, local PvP).
 * Seat 1 is "me" (bottom / right), seat 2 is the bot or Player 2 (top / left).
 */
export function useGamePageViewModel() {
  const { data: session } = useSession();
  const seat1Board = useGameStore((state) => state.seat1Board);
  const seat2Board = useGameStore((state) => state.seat2Board);
  const currentRoll = useGameStore((state) => state.currentRoll);
  const seatScores = useGameStore((state) => state.seatScores);
  const phase = useGameStore((state) => state.phase);
  const gameMode = useGameStore((state) => state.gameMode);
  const botDifficulty = useGameStore((state) => state.botDifficulty);
  const interactionLocked = useGameStore((state) => state.interactionLocked);
  const winner = useGameStore((state) => state.winner);
  const rematch = useGameStore((state) => state.rematch);
  const placePlayerDie = useGameStore((state) => state.placePlayerDie);
  const botMove = useGameStore((state) => state.botMove);

  const isLocal = gameMode === GAME_MODE.LOCAL_PVP;
  const isSeat1Turn = phase === GAME_PHASE.PLAYER_TURN;
  const isSeat2Turn = phase === GAME_PHASE.BOT_TURN;
  const isBotThinking = !isLocal && isSeat2Turn;

  const scanColumn = useColumnScan(isBotThinking, getAvailableColumns(seat2Board));

  const signedInName = session?.user?.name ?? null;
  const seat1Name = isLocal ? "Player 1" : (signedInName ?? "You");
  const seat2Name = isLocal ? "Player 2" : "Bot";
  const activeName = isSeat1Turn ? seat1Name : seat2Name;

  const mode: ModeView = isLocal
    ? { title: "Local PvP" }
    : { title: "vs Bot", detail: DIFFICULTY_LABEL[botDifficulty] };

  const me: TableSeat = {
    name: seat1Name,
    initial: isLocal ? "1" : undefined,
    detail: isLocal ? (isSeat1Turn ? "To move" : "Waiting") : signedInName ? "You" : undefined,
    highlighted: isLocal ? isSeat1Turn : true,
    chip: isSeat1Turn ? "Your turn" : undefined,
    total: seatScores.seat1,
    board: seat1Board,
    boardTitle: isLocal ? "Player 1 board" : "Player board",
  };

  const opponent: TableSeat = {
    name: seat2Name,
    initial: isLocal ? "2" : undefined,
    detail: isLocal ? (isSeat2Turn ? "To move" : "Waiting") : DIFFICULTY_LABEL[botDifficulty],
    highlighted: isLocal && isSeat2Turn,
    chip: isSeat2Turn ? (isLocal ? "Your turn" : "Thinking") : undefined,
    total: seatScores.seat2,
    board: seat2Board,
    boardTitle: isLocal ? "Player 2 board" : "Bot board",
    scanColumn,
  };

  const tray: TrayView = {
    die: isSeat1Turn || isSeat2Turn ? currentRoll : null,
    rolledByOpponent: isBotThinking,
    caption: isLocal ? `${activeName} rolled` : isSeat1Turn ? "You rolled" : "Bot's turn",
    awaitingRoll: isBotThinking,
    hint: isBotThinking ? "Bot is thinking..." : "Choose a column",
  };

  const turnLine = isBotThinking
    ? { text: "Bot is thinking...", isMine: false }
    : isSeat1Turn || isSeat2Turn
      ? { text: isLocal ? `${activeName}'s turn` : "Your turn", isMine: true }
      : null;

  const placingSeat = isSeat1Turn ? "me" : isSeat2Turn && isLocal ? "opponent" : null;
  const placement: TablePlacement | null =
    placingSeat && currentRoll !== null && !interactionLocked
      ? {
          seat: placingSeat,
          die: currentRoll,
          columns: getAvailableColumns(placingSeat === "me" ? seat1Board : seat2Board),
          onSelect: placePlayerDie,
        }
      : null;

  return {
    phase,
    mode,
    me,
    opponent,
    tray,
    turnLine,
    placement,
    /** Set once the match is over, from Player 1's / your point of view. */
    outcome: phase === GAME_PHASE.FINISHED ? toOutcome(winner) : null,
    isLocal,
    seatScores,
    rematch,
    botMove,
  };
}
