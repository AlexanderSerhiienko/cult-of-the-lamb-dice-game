"use client";

import { cx } from "@/lib/cx";

type SwitchProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  /** Accessible name, e.g. "Sound effects". */
  label: string;
};

/* "On" / "Off" text, then a framed track whose knob is red when on and ash when off. */
export function Switch({ checked, onChange, label }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className="flex shrink-0 cursor-pointer items-center gap-3.5"
    >
      <span aria-hidden className="w-7 text-right text-[17px] text-bone-2">
        {checked ? "On" : "Off"}
      </span>
      <span
        aria-hidden
        className={cx(
          "flex h-8 w-14 items-center border-[1.5px] p-[3px] md:border-2",
          checked ? "justify-end border-red" : "justify-start border-bone",
        )}
      >
        <span className={cx("size-[22px]", checked ? "bg-red" : "bg-ash")} />
      </span>
    </button>
  );
}
