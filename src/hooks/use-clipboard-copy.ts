"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type ClipboardCopyState = "idle" | "copied" | "failed";

const COPIED_RESET_MS = 1500;

/** Copies text to the clipboard; the state reads "copied" for a moment, or "failed" until the next try. */
export function useClipboardCopy() {
  const [state, setState] = useState<ClipboardCopyState>("idle");
  const resetTimerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    },
    [],
  );

  const copy = useCallback(async (text: string) => {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
      resetTimerRef.current = window.setTimeout(() => setState("idle"), COPIED_RESET_MS);
    } catch {
      setState("failed");
    }
  }, []);

  return { state, copy };
}
