import Link from "next/link";
import type { ReactNode } from "react";
import { BareTree } from "@/components/art/bare-tree";
import { AccountBadge } from "@/components/layout/account-badge";
import { IconButton } from "@/components/ui/icon-button";
import { ChevronLeftIcon } from "@/components/ui/icons";
import { cx } from "@/lib/cx";

type ScreenLayoutProps = {
  title: string;
  lead?: ReactNode;
  /** Where the back button goes; `null` shows the wordmark instead (pages reached from a link). */
  backHref?: string | null;
  /** Rank and MMR in the account badge; off on ranked screens, which show them already. */
  accountShowsRank?: boolean;
  /** No way back, e.g. while searching for a ranked match (cancel first). */
  hideBack?: boolean;
  /** The corner tree on wide screens; off where the content is too wide for it. */
  showTree?: boolean;
  /** Hide the account corner, e.g. when the page itself asks the player to sign in. */
  showAccount?: boolean;
  /** Primary actions: at the bottom of the phone screen, centred under the content on desktop. */
  actions?: ReactNode;
  children?: ReactNode;
  /** Width of the content on desktop. */
  contentClassName?: string;
};

/** Layout for every screen except the main menu and the game table. */
export function ScreenLayout({
  title,
  lead,
  backHref = "/",
  accountShowsRank = true,
  showAccount = true,
  hideBack = false,
  showTree = true,
  actions,
  children,
  contentClassName,
}: ScreenLayoutProps) {
  return (
    <div className={cx("screen-layout relative", hideBack && "gap-x-0")}>
      <div className="flex items-center [grid-area:back] md:px-5">
        {hideBack ? null : backHref === null ? (
          <Link href="/" className="font-disp text-2xl leading-none whitespace-nowrap text-bone">
            Knucklebones
          </Link>
        ) : (
          <IconButton href={backHref} label="Menu" icon={<ChevronLeftIcon />} showLabelOnDesktop />
        )}
      </div>

      {showAccount ? (
        <div className="hidden items-center justify-end [grid-area:account] md:flex md:px-5">
          <AccountBadge showRank={accountShowsRank} />
        </div>
      ) : null}

      <h1
        className={cx(
          "flex min-w-0 items-center truncate font-disp text-[28px] leading-none [grid-area:title] md:justify-center md:text-[64px]",
          backHref === null && "sr-only",
        )}
      >
        {title}
      </h1>

      {lead ? (
        <p className="pt-2.5 text-[17px] leading-snug text-bone-2 italic [grid-area:lead] md:pt-2.5 md:text-center md:text-[19px]">
          {lead}
        </p>
      ) : null}

      <div
        className={cx(
          "flex min-h-0 flex-col gap-3.5 pt-3.5 [grid-area:body] md:mx-auto md:items-center md:gap-10 md:px-[60px] md:pt-8",
          contentClassName,
        )}
      >
        {children}
      </div>

      {actions ? (
        <div className="flex flex-col gap-2.5 pt-3 [grid-area:actions] md:flex-row md:justify-center md:gap-[18px] md:pt-8">
          {actions}
        </div>
      ) : null}

      {showTree ? (
        <BareTree className="pointer-events-none absolute bottom-[18px] left-2.5 -z-10 hidden h-[251px] w-[190px] wide:block" />
      ) : null}
    </div>
  );
}
