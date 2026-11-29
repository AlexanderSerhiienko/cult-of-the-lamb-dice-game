"use client";

import { useEffect, useState } from "react";
import { cx } from "@/lib/cx";

type ToastProps = {
  eventKey: number;
  message: string;
  durationMs?: number;
  className?: string;
};

export function Toast({ eventKey, message, durationMs = 1400, className }: ToastProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (eventKey === 0) {
      return;
    }

    const animationFrameId = window.requestAnimationFrame(() => {
      setVisible(true);
    });

    const timeoutId = window.setTimeout(() => {
      setVisible(false);
    }, durationMs);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.clearTimeout(timeoutId);
    };
  }, [durationMs, eventKey]);

  if (!visible) {
    return null;
  }

  return (
    <div
      role="status"
      className={cx(
        "fixed top-[max(16px,env(safe-area-inset-top))] left-1/2 z-50 -translate-x-1/2 border-[1.5px] border-l-[6px] border-bone border-l-red bg-plate px-4 py-2 text-[15px] whitespace-nowrap italic md:top-8",
        className,
      )}
    >
      {message}
    </div>
  );
}
