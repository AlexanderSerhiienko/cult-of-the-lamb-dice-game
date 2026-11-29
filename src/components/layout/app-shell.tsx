"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { ReactNode } from "react";
import { GameHeaderActions } from "@/components/layout/game-header-actions";
import { AccountBadge } from "@/components/layout/account-badge";
import { TopBar } from "@/components/layout/top-bar";
import { OnlineHeaderActions } from "@/components/layout/online-header-actions";
import { GAME_STATUS } from "@/features/game/core/types";
import { useGameStore } from "@/features/game/store/use-game-store";
import { leaveRoom } from "@/features/online/api";
import { useRouteLeave } from "@/hooks/use-route-leave";

type AppShellProps = {
  children: ReactNode;
};

function getOnlineRoomId(pathname: string): string | null {
  const match = pathname.match(/^\/online\/room\/([^/]+)\/play$/);
  return match?.[1] ?? null;
}

function getShellRouteContext(pathname: string) {
  const isHomeRoute = pathname === "/";
  const isGameRoute = pathname.startsWith("/game");
  const isOnlineEntryRoute = pathname === "/online";
  const isOnlineLobbyRoute = /^\/online\/room\/[^/]+$/.test(pathname);
  const isOnlinePlayRoute = /^\/online\/room\/[^/]+\/play$/.test(pathname);
  const isRankedRoute = pathname === "/ranked";
  const isRankedMatchRoute = /^\/ranked\/match\/[^/]+$/.test(pathname);

  return {
    isHomeRoute,
    isGameRoute,
    isOnlineRoute: isOnlineEntryRoute || isOnlineLobbyRoute || isOnlinePlayRoute,
    isOnlineEntryRoute,
    isOnlineLobbyRoute,
    isOnlinePlayRoute,
    isRankedRoute,
    isRankedMatchRoute,
    showGameActions: isGameRoute,
    showOnlineActions: isOnlinePlayRoute,
    showRankedSegment: !isRankedRoute && !isRankedMatchRoute && !isOnlinePlayRoute,
    onlineRoomId: isOnlinePlayRoute ? getOnlineRoomId(pathname) : null,
    contextLabel: isOnlinePlayRoute
      ? "Online match"
      : isOnlineLobbyRoute
        ? "Online room"
        : isOnlineEntryRoute
          ? "Online"
          : isRankedMatchRoute
            ? "Ranked match"
            : isRankedRoute
              ? "Ranked"
              : isGameRoute
                ? "Game"
                : null,
  };
}

export function AppShell({ children }: AppShellProps) {
  const router = useRouter();
  const pathname = usePathname();
  const routeContext = getShellRouteContext(pathname);
  const startGame = useGameStore((state) => state.startGame);
  const resetGame = useGameStore((state) => state.resetGame);
  const status = useGameStore((state) => state.status);
  const [isLeavingOnlineMatch, setIsLeavingOnlineMatch] = useState(false);

  async function handleLeaveOnlineMatch() {
    if (!routeContext.onlineRoomId || isLeavingOnlineMatch) {
      return;
    }

    setIsLeavingOnlineMatch(true);
    try {
      await leaveRoom(routeContext.onlineRoomId);
      router.push("/");
    } finally {
      setIsLeavingOnlineMatch(false);
    }
  }

  useRouteLeave({
    pathname,
    isInScope: (path) => path === "/game" || path.startsWith("/game/"),
    onLeave: resetGame,
  });

  const headerActions = routeContext.showGameActions ? (
    <GameHeaderActions
      onStartGame={startGame}
      onResetGame={resetGame}
      isResetDisabled={status === GAME_STATUS.IDLE}
    />
  ) : routeContext.showOnlineActions ? (
    <OnlineHeaderActions onLeaveMatch={handleLeaveOnlineMatch} isLeaving={isLeavingOnlineMatch} />
  ) : null;

  return (
    <div className="flex min-h-dvh flex-col px-4 pt-[max(12px,env(safe-area-inset-top))] pb-[max(12px,env(safe-area-inset-bottom))] md:page-frame md:px-11 md:pt-3.5 md:pb-11">
      <TopBar
        left={
          <>
            <Link href="/" className="font-disp text-2xl leading-none whitespace-nowrap text-bone">
              Knucklebones
            </Link>
            {routeContext.contextLabel ? (
              <span className="hidden text-[15px] whitespace-nowrap text-bone-2 italic sm:inline">
                {routeContext.contextLabel}
              </span>
            ) : null}
          </>
        }
        center={headerActions}
        right={<AccountBadge showRank={routeContext.showRankedSegment} />}
      />
      <main className="isolate flex min-h-0 flex-1 flex-col">{children}</main>
    </div>
  );
}
