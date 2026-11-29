"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { AccountBadge } from "@/components/layout/account-badge";
import { TopBar } from "@/components/layout/top-bar";
import { useGameStore } from "@/features/game/store/use-game-store";
import { useRouteLeave } from "@/hooks/use-route-leave";

type AppShellProps = {
  children: ReactNode;
};

function getShellRouteContext(pathname: string) {
  const isGameRoute = pathname.startsWith("/game");
  const isOnlineEntryRoute = pathname === "/online";
  const isOnlineLobbyRoute = /^\/online\/room\/[^/]+$/.test(pathname);
  const isOnlineJoinRoute = /^\/online\/join\/[^/]+$/.test(pathname);
  const isOnlinePlayRoute = /^\/online\/room\/[^/]+\/play$/.test(pathname);
  const isRankedRoute = pathname === "/ranked";
  const isRankedMatchRoute = /^\/ranked\/match\/[^/]+$/.test(pathname);

  return {
    /* Screens that draw their own top row: game tables, the main menu and the redesigned pages. */
    ownsTopBar:
      isGameRoute ||
      isOnlineEntryRoute ||
      isOnlineJoinRoute ||
      isOnlineLobbyRoute ||
      isOnlinePlayRoute ||
      isRankedMatchRoute ||
      pathname === "/" ||
      pathname === "/bot",
    showRankedSegment: !isRankedRoute && !isRankedMatchRoute && !isOnlinePlayRoute,
    contextLabel: isRankedRoute ? "Ranked" : null,
  };
}

/** Page ground, the desktop frame and (outside game screens) the top bar. */
export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const routeContext = getShellRouteContext(pathname);
  const resetGame = useGameStore((state) => state.resetGame);

  useRouteLeave({
    pathname,
    isInScope: (path) => path === "/game" || path.startsWith("/game/"),
    onLeave: resetGame,
  });

  return (
    <div className="flex h-dvh min-h-0 flex-col px-4 pt-[max(12px,env(safe-area-inset-top))] pb-[max(12px,env(safe-area-inset-bottom))] md:page-frame md:px-11 md:pt-3.5 md:pb-11">
      {routeContext.ownsTopBar ? null : (
        <TopBar
          left={
            <>
              <Link
                href="/"
                className="font-disp text-2xl leading-none whitespace-nowrap text-bone"
              >
                Knucklebones
              </Link>
              {routeContext.contextLabel ? (
                <span className="hidden text-[15px] whitespace-nowrap text-bone-2 italic sm:inline">
                  {routeContext.contextLabel}
                </span>
              ) : null}
            </>
          }
          right={<AccountBadge showRank={routeContext.showRankedSegment} />}
        />
      )}
      <main className="isolate flex min-h-0 flex-1 flex-col overflow-y-auto">{children}</main>
    </div>
  );
}
