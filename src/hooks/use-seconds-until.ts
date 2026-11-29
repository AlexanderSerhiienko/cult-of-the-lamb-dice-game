"use client";

import { useEffect, useState } from "react";

/** Whole seconds left until `deadlineMs` (never below 0), ticking every second; null without a deadline. */
export function useSecondsUntil(deadlineMs: number | null) {
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    if (deadlineMs === null) {
      return;
    }
    const intervalId = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(intervalId);
  }, [deadlineMs]);

  return deadlineMs === null ? null : Math.max(0, Math.ceil((deadlineMs - nowMs) / 1000));
}
