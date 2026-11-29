"use client";

import { useState } from "react";
import { cx } from "@/lib/cx";

export const ROOM_CODE_LENGTH = 6;
const CELL_INDEXES = Array.from({ length: ROOM_CODE_LENGTH }, (_, index) => index);

/* Cells share the row and stop growing at 46px (phone) / 54px (desktop). */
const ROW_CLASS = "flex w-full max-w-[306px] gap-1.5 md:max-w-[364px] md:gap-2";
const CELL_CLASS =
  "grid h-14 min-w-0 flex-1 place-items-center bg-soot font-code text-[30px] leading-none font-bold md:h-[66px] md:text-[36px]";
const IDLE_CELL_CLASS = "border-[1.5px] border-bone md:border-2";
/* The next cell to fill, or the last one once the code is complete: where typing goes. */
const CURSOR_CELL_CLASS = "border-2 border-red md:border-[3px]";

function CodeCells({ value, cursorIndex }: { value: string; cursorIndex: number | null }) {
  return (
    <span aria-hidden className={ROW_CLASS}>
      {CELL_INDEXES.map((index) => (
        <span
          key={index}
          className={cx(CELL_CLASS, cursorIndex === index ? CURSOR_CELL_CLASS : IDLE_CELL_CLASS)}
        >
          {value.charAt(index)}
        </span>
      ))}
    </span>
  );
}

/** A room code shown as six boxed characters. */
export function RoomCode({ code }: { code: string }) {
  return (
    <span
      role="img"
      aria-label={`Room code ${code.split("").join(" ")}`}
      className="flex w-full justify-center md:justify-start"
    >
      <CodeCells value={code} cursorIndex={null} />
    </span>
  );
}

type RoomCodeInputProps = {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  onSubmit?: () => void;
};

/** Six boxes over a real text input: the next box to fill is outlined in red while focused. */
export function RoomCodeInput({ value, onChange, disabled = false, onSubmit }: RoomCodeInputProps) {
  const [focused, setFocused] = useState(false);
  const cursorIndex = focused ? Math.min(value.length, ROOM_CODE_LENGTH - 1) : null;

  return (
    <label className={cx("relative flex w-full", disabled ? "cursor-not-allowed" : "cursor-text")}>
      <span className="sr-only">Room code</span>
      <input
        value={value}
        disabled={disabled}
        maxLength={ROOM_CODE_LENGTH}
        autoCapitalize="characters"
        autoComplete="off"
        spellCheck={false}
        onChange={(event) =>
          onChange(
            event.target.value
              .replace(/[^a-z0-9]/gi, "")
              .toUpperCase()
              .slice(0, ROOM_CODE_LENGTH),
          )
        }
        onKeyDown={(event) => {
          if (event.key === "Enter" && onSubmit) {
            onSubmit();
          }
        }}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="absolute inset-0 size-full cursor-[inherit] bg-transparent text-transparent caret-transparent outline-none"
      />
      <CodeCells value={value} cursorIndex={cursorIndex} />
    </label>
  );
}
