"use client";

import { useRef, type KeyboardEvent } from "react";
import { cx } from "@/lib/cx";

type TabsProps<T extends string> = {
  label: string;
  tabs: ReadonlyArray<{ value: T; label: string }>;
  value: T;
  onChange: (value: T) => void;
  /** id of the panel the tabs control; label the panel with `getTabId(panelId, value)`. */
  panelId: string;
};

export function getTabId(panelId: string, value: string) {
  return `${panelId}-tab-${value}`;
}

/*
 * Segmented tabs: the selected tab is filled with bone. Phone: equal widths over a bottom rule.
 * Desktop: tabs sized to their label, in the header strip of the block they switch.
 * Keyboard: one tab stop; arrow keys, Home and End move between tabs and select them.
 */
export function Tabs<T extends string>({ label, tabs, value, onChange, panelId }: TabsProps<T>) {
  const buttonsRef = useRef<Array<HTMLButtonElement | null>>([]);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const current = tabs.findIndex((tab) => tab.value === value);
    const last = tabs.length - 1;
    const next =
      event.key === "ArrowRight"
        ? current === last
          ? 0
          : current + 1
        : event.key === "ArrowLeft"
          ? current === 0
            ? last
            : current - 1
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : null;
    if (next === null) {
      return;
    }
    event.preventDefault();
    onChange(tabs[next].value);
    buttonsRef.current[next]?.focus();
  }

  return (
    <div
      role="tablist"
      aria-label={label}
      onKeyDown={handleKeyDown}
      className="flex border-b-[1.5px] border-line md:border-b-2 md:border-bone"
    >
      {tabs.map((tab, index) => {
        const selected = tab.value === value;
        return (
          <button
            key={tab.value}
            ref={(element) => {
              buttonsRef.current[index] = element;
            }}
            id={getTabId(panelId, tab.value)}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-controls={panelId}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(tab.value)}
            className={cx(
              "h-[42px] flex-1 cursor-pointer px-6 text-[19px] whitespace-nowrap md:flex-none",
              selected ? "bg-bone text-soot" : "text-bone-2 hover:text-bone",
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
