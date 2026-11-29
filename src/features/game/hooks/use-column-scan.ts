"use client";

import { useEffect, useState } from "react";
import type { ColumnIndex } from "@/features/game/core/types";

const SCAN_STEP_MS = 340;

/**
 * While `active`, walks through `columns` one after another, as if someone were weighing each move.
 * Returns the column looked at right now, or null.
 */
export function useColumnScan(active: boolean, columns: ColumnIndex[]): ColumnIndex | null {
  const [step, setStep] = useState(0);
  const count = columns.length;

  useEffect(() => {
    if (!active || count === 0) {
      return;
    }
    const intervalId = window.setInterval(() => setStep((value) => value + 1), SCAN_STEP_MS);
    return () => {
      window.clearInterval(intervalId);
      setStep(0);
    };
  }, [active, count]);

  return active && count > 0 ? columns[step % count] : null;
}
