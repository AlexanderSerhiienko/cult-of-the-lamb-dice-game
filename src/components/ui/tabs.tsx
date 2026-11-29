"use client";

import { cx } from "@/lib/cx";

type TabsProps<T extends string> = {
  label: string;
  tabs: ReadonlyArray<{ value: T; label: string }>;
  value: T;
  onChange: (value: T) => void;
  /** id of the panel the tabs control. */
  panelId: string;
  className?: string;
};

/*
 * Segmented tabs: the selected tab is filled with bone. Phone: equal widths over a bottom rule.
 * Desktop: tabs sized to their label, sitting in the header strip of the block they switch.
 */
export function Tabs<T extends string>({
  label,
  tabs,
  value,
  onChange,
  panelId,
  className,
}: TabsProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={label}
      className={cx("flex border-b-[1.5px] border-line md:border-b-2 md:border-bone", className)}
    >
      {tabs.map((tab) => {
        const selected = tab.value === value;
        return (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-controls={panelId}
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
