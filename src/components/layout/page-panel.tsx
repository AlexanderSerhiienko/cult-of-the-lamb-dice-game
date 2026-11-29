"use client";

import type { ReactNode } from "react";
import { IconButton } from "@/components/ui/icon-button";
import { ChevronLeftIcon } from "@/components/ui/icons";

type PagePanelProps = {
  children: ReactNode;
  maxWidthClassName: string;
  panelClassName: string;
  backHref?: string;
  backLabel?: string;
};

export function PagePanel({
  children,
  maxWidthClassName,
  panelClassName,
  backHref,
  backLabel = "Main menu",
}: PagePanelProps) {
  return (
    <div className={`relative mx-auto w-full ${maxWidthClassName}`}>
      {backHref ? (
        <IconButton
          href={backHref}
          label={backLabel}
          icon={<ChevronLeftIcon />}
          showLabelOnDesktop
          className="mb-4"
        />
      ) : null}
      <section className={panelClassName}>{children}</section>
    </div>
  );
}
