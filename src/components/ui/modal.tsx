"use client";

import { useEffect } from "react";
import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  /** Id of the element that names the dialog (usually its heading). */
  labelledBy?: string;
  className?: string;
};

/*
 * Centred card over a dark scrim; the screen behind stays visible but dimmed.
 * Desktop adds the double inner rule. Escape and a click on the scrim close it.
 */
export function Modal({ isOpen, onClose, children, labelledBy, className }: ModalProps) {
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-pit/80 px-4 pt-[max(16px,env(safe-area-inset-top))] pb-[max(16px,env(safe-area-inset-bottom))]"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        className={cx(
          "animate-modal-pop flex w-full max-w-[420px] flex-col items-center gap-3.5 border-[1.5px] border-bone bg-soot px-[18px] pt-[26px] pb-[22px] text-center md:w-auto md:max-w-none md:min-w-[560px] md:gap-[18px] md:border-[3px] md:px-14 md:pt-10 md:pb-11 md:inner-frame",
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}
