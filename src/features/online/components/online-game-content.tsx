"use client";

import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { GAME_PHASE } from "@/features/game/core/types";
import { getAvailableColumns } from "@/features/game/core/rules";
import { GameResultModal } from "@/features/game/components/game-result-modal";
import { GameTable } from "@/features/game/components/table/game-table";
import type { ModeView } from "@/features/game/components/table/mode-label";
import { leaveRoom } from "@/features/online/api";
import { useGameStore } from "@/features/game/store/use-game-store";

type OnlineGameContentProps = {
  mySeat: 1 | 2;
  userId: string;
  onSelectColumn: (column: 0 | 1 | 2) => void;
  mode: ModeView;
  /** Shown in the opponent's bar; "Opponent" when unknown. */
  opponentName?: string;
  /** Connection or timeout message; replaces the mode label while shown. */
  banner?: ReactNode;
  interactionBlocked?: boolean;
  /** Ranked turn clock. */
  turnTimer?: { secondsLeft: number; totalSeconds: number } | null;
  opponentOffline?: boolean;
  backToHref?: string;
  /** Private rooms are left (and forfeited) on the way out; ranked matches are not. */
  leaveRoomOnExit?: boolean;
  resultDetails?: ReactNode;
};

function getSeatPerspective(params: {
  mySeat: 1 | 2;
  seat1Board: ReturnType<typeof useGameStore.getState>["seat1Board"];
  seat2Board: ReturnType<typeof useGameStore.getState>["seat2Board"];
  seatScores: ReturnType<typeof useGameStore.getState>["seatScores"];
}) {
  const { mySeat, seat1Board, seat2Board, seatScores } = params;

  if (mySeat === 1) {
    return {
      myBoard: seat1Board,
      opponentBoard: seat2Board,
      myScore: seatScores.seat1,
      opponentScore: seatScores.seat2,
      winningToken: "player" as const,
    };
  }

  return {
    myBoard: seat2Board,
    opponentBoard: seat1Board,
    myScore: seatScores.seat2,
    opponentScore: seatScores.seat1,
    winningToken: "bot" as const,
  };
}

function getSelectableOnlineColumns(params: {
  isMyTurn: boolean;
  interactionLocked: boolean;
  interactionBlocked: boolean;
  currentRoll: number | null;
  myBoard: ReturnType<typeof useGameStore.getState>["seat1Board"];
}) {
  const { isMyTurn, interactionLocked, interactionBlocked, currentRoll, myBoard } = params;

  if (!isMyTurn || interactionLocked || interactionBlocked || currentRoll === null) {
    return [];
  }

  return getAvailableColumns(myBoard);
}

function getOnlineResultText(params: {
  winner: ReturnType<typeof useGameStore.getState>["winner"];
  winningToken: "player" | "bot";
}) {
  const { winner, winningToken } = params;

  if (winner === "draw") {
    return "Draw";
  }

  return winner === winningToken ? "Victory" : "Defeat";
}

export function OnlineGameContent({
  mySeat,
  userId,
  onSelectColumn,
  mode,
  opponentName = "Opponent",
  banner,
  interactionBlocked = false,
  turnTimer = null,
  opponentOffline = false,
  backToHref = "/",
  leaveRoomOnExit = true,
  resultDetails,
}: OnlineGameContentProps) {
  const router = useRouter();
  const { data: session } = useSession();
  const phase = useGameStore((state) => state.phase);
  const seatScores = useGameStore((state) => state.seatScores);
  const seat1Board = useGameStore((state) => state.seat1Board);
  const seat2Board = useGameStore((state) => state.seat2Board);
  const currentRoll = useGameStore((state) => state.currentRoll);
  const winner = useGameStore((state) => state.winner);
  const interactionLocked = useGameStore((state) => state.interactionLocked);
  const turnUserId = useGameStore((state) => state.onlineTurnUserId);
  const onlineRoomId = useGameStore((state) => state.onlineRoomId);
  const [isLeaving, setIsLeaving] = useState(false);

  const isMyTurn = turnUserId === userId && phase === GAME_PHASE.PLAYER_TURN;
  const isOpponentTurn = !isMyTurn && phase === GAME_PHASE.PLAYER_TURN;
  const { myBoard, opponentBoard, myScore, opponentScore, winningToken } = getSeatPerspective({
    mySeat,
    seat1Board,
    seat2Board,
    seatScores,
  });
  const availableColumns = getSelectableOnlineColumns({
    isMyTurn,
    interactionLocked,
    interactionBlocked,
    currentRoll,
    myBoard,
  });
  const myName = session?.user?.name ?? "You";

  async function handleBack() {
    setIsLeaving(true);
    if (leaveRoomOnExit && onlineRoomId) {
      await leaveRoom(onlineRoomId).catch(() => undefined);
    }
    router.push(backToHref);
  }

  return (
    <GameTable
      mode={mode}
      banner={banner}
      opponent={{
        name: opponentName,
        detail: opponentOffline ? "Disconnected" : undefined,
        highlighted: false,
        chip: opponentOffline ? "Offline" : undefined,
        total: opponentScore,
        board: opponentBoard,
        boardTitle: "Opponent board",
      }}
      me={{
        name: myName,
        detail: "You",
        highlighted: true,
        chip: isMyTurn ? "Your turn" : undefined,
        total: myScore,
        board: myBoard,
        boardTitle: "Your board",
      }}
      tray={{
        die: isMyTurn || isOpponentTurn ? currentRoll : null,
        rolledByOpponent: isOpponentTurn,
        caption: isMyTurn ? "You rolled" : "Opponent rolled",
        hint: isMyTurn ? "Choose a column" : `Waiting for ${opponentName}...`,
        timer: turnTimer,
      }}
      turnLine={
        isMyTurn ? { text: "Your turn", isMine: true } : { text: "Opponent's turn", isMine: false }
      }
      placement={
        isMyTurn && currentRoll !== null && availableColumns.length > 0
          ? {
              seat: "me",
              die: currentRoll,
              columns: [...availableColumns],
              onSelect: onSelectColumn,
            }
          : null
      }
      back={{
        label: leaveRoomOnExit ? "Leave match" : "Menu",
        onClick: handleBack,
        disabled: isLeaving,
      }}
    >
      {phase === GAME_PHASE.FINISHED && winner ? (
        <GameResultModal
          isOpen
          resultText={getOnlineResultText({ winner, winningToken })}
          playerScore={myScore}
          botScore={opponentScore}
          onRematch={handleBack}
          onClose={() => undefined}
          actionLabel="Back to menu"
          details={resultDetails}
        />
      ) : null}
    </GameTable>
  );
}
