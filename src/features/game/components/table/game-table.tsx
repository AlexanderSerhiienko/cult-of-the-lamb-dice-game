"use client";

import { useState, type ReactNode } from "react";
import { BareTree } from "@/components/art/bare-tree";
import { IconButton } from "@/components/ui/icon-button";
import { ChevronLeftIcon } from "@/components/ui/icons";
import type { Board, ColumnIndex, DieValue } from "@/features/game/core/types";
import { previewPlacement } from "@/features/game/core/preview";
import { useDisplaySettings } from "@/features/settings/store/use-display-settings";
import { GameBoard, type BoardPlacement } from "@/features/game/components/board/game-board";
import { DieTray, type TrayView } from "@/features/game/components/table/die-tray";
import { ModeLabel, type ModeView } from "@/features/game/components/table/mode-label";
import { PlayerBar, type SeatView } from "@/features/game/components/table/player-bar";
import { SoundToggle } from "@/features/game/components/sound-toggle";
import { cx } from "@/lib/cx";

export type TableSeat = SeatView & {
  board: Board;
  /** Accessible name of the board; columns are "<title> column N". */
  boardTitle: string;
  /** Column the opponent is looking at while it thinks (the bot "weighs" its move). */
  scanColumn?: ColumnIndex | null;
};

export type TableSeatId = "me" | "opponent";

export type TablePlacement = {
  /** Which board takes the rolled die. */
  seat: TableSeatId;
  die: DieValue;
  columns: ColumnIndex[];
  onSelect: (columnIndex: ColumnIndex) => void;
};

type GameTableProps = {
  mode: ModeView;
  /** A status message that takes the mode label's place (connection, timeouts). */
  banner?: ReactNode;
  /** Top on phones, left on desktop. */
  opponent: TableSeat;
  /** Bottom on phones, right on desktop. */
  me: TableSeat;
  tray: TrayView;
  /** Phone line between the boards: "Your turn", "Bot is thinking...". */
  /** Phone line between the boards; null outside a turn (before the first roll, after the match). */
  turnLine: { text: string; isMine: boolean } | null;
  /** Set while the person at this device may place the rolled die. */
  placement: TablePlacement | null;
  back: { label: string; href?: string; onClick?: () => void; disabled?: boolean };
  /** Overlays such as the result dialog. */
  children?: ReactNode;
};

/** The game screen for every mode: two boards, two player bars, the die tray and the controls. */
export function GameTable({
  mode,
  banner,
  opponent,
  me,
  tray,
  turnLine,
  placement,
  back,
  children,
}: GameTableProps) {
  /* The hovered column belongs to one board: when the turn passes it no longer applies. */
  const [hovered, setHovered] = useState<{ seat: TableSeatId; column: ColumnIndex } | null>(null);
  const showScorePreview = useDisplaySettings((state) => state.scorePreview);
  const activeColumn =
    placement && hovered?.seat === placement.seat && placement.columns.includes(hovered.column)
      ? hovered.column
      : null;

  const placingSeat = placement?.seat ?? null;
  const placingBoard = placingSeat === "opponent" ? opponent.board : me.board;
  const otherBoard = placingSeat === "opponent" ? me.board : opponent.board;
  const preview =
    placement && activeColumn !== null
      ? previewPlacement(placingBoard[activeColumn], otherBoard[activeColumn], placement.die)
      : null;

  function boardPlacementFor(seat: TableSeatId): BoardPlacement | null {
    if (!placement || placement.seat !== seat) {
      return null;
    }

    return {
      selectableColumns: placement.columns,
      rolledDie: placement.die,
      preview:
        preview && activeColumn !== null
          ? { column: activeColumn, gain: showScorePreview ? preview.gain : null }
          : null,
      onSelect: placement.onSelect,
      onPreview: (column) => setHovered(column === null ? null : { seat, column }),
    };
  }

  function doomFor(seat: TableSeatId) {
    if (
      !showScorePreview ||
      !placement ||
      placement.seat === seat ||
      !preview ||
      preview.loss === 0 ||
      activeColumn === null
    ) {
      return null;
    }

    return { column: activeColumn, value: placement.die, loss: preview.loss };
  }

  const opponentDieOnPhone = tray.rolledByOpponent ? tray.die : null;

  return (
    <div className="game-table">
      {/* A banner may be wider than the tray column; it overflows evenly into the empty top row. */}
      <div className="flex min-h-[22px] items-center justify-center [grid-area:mode] lg:w-max lg:max-w-[640px] lg:justify-self-center">
        {banner ?? <ModeLabel {...mode} />}
      </div>

      <PlayerBar
        {...opponent}
        rolledDie={opponentDieOnPhone}
        className="[grid-area:opp-bar] lg:mx-4 lg:mb-[22px] lg:self-end xl:mx-11"
      />
      <GameBoard
        title={opponent.boardTitle}
        board={opponent.board}
        side="top"
        placement={boardPlacementFor("opponent")}
        doom={doomFor("opponent")}
        scanColumn={opponent.scanColumn ?? null}
        className="[grid-area:opp-board] lg:mt-10 lg:self-start"
      />

      <p
        className={cx(
          "flex h-[22px] items-center justify-center text-lg [grid-area:turn] lg:hidden",
          turnLine?.isMine && "text-red-text",
        )}
      >
        {turnLine?.text}
      </p>

      <GameBoard
        title={me.boardTitle}
        board={me.board}
        side="bottom"
        placement={boardPlacementFor("me")}
        doom={doomFor("me")}
        scanColumn={me.scanColumn ?? null}
        className="[grid-area:me-board] lg:mt-10 lg:self-start"
      />
      <PlayerBar {...me} className="[grid-area:me-bar] lg:mx-4 lg:mb-[22px] lg:self-end xl:mx-11" />

      <div className="flex h-[110px] items-center justify-start [grid-area:back] lg:h-auto lg:px-5">
        <IconButton
          icon={<ChevronLeftIcon />}
          label={back.label}
          href={back.href}
          onClick={back.onClick}
          disabled={back.disabled}
          showLabelOnDesktop
        />
      </div>

      <div className="flex min-h-0 flex-col items-center [grid-area:tray] lg:pt-[22px]">
        <DieTray {...tray} />
        <div className="hidden min-h-0 w-full flex-1 flex-col items-center justify-end gap-3 pb-1 lg:flex">
          <BareTree className="min-h-0 w-[260px] max-w-full flex-1" />
          <p className="text-[15px] leading-none">What is cast cannot be uncast.</p>
        </div>
      </div>

      <div className="flex items-center justify-end gap-2.5 [grid-area:controls] lg:px-5">
        <SoundToggle />
      </div>

      {children}
    </div>
  );
}
