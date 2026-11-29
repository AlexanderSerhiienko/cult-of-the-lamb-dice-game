"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { AmbientLife } from "@/components/art/ambient-life";
import { useGameStore } from "@/features/game/store/use-game-store";
import { useStoredPreferences } from "@/features/settings/hooks/use-stored-preferences";
import { useRouteLeave } from "@/hooks/use-route-leave";

type AppShellProps = {
  children: ReactNode;
};

/*
 * Page ground and the desktop double frame around every screen. Each screen draws its own top row
 * (ScreenLayout, the main menu, the game table). Leaving the device game routes resets the game.
 */
export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const resetGame = useGameStore((state) => state.resetGame);

  useStoredPreferences();
  useRouteLeave({
    pathname,
    isInScope: (path) => path === "/game" || path.startsWith("/game/"),
    onLeave: resetGame,
  });

  return (
    <div className="flex h-dvh min-h-0 flex-col px-4 pt-[max(12px,env(safe-area-inset-top))] pb-[max(12px,env(safe-area-inset-bottom))] md:page-frame md:px-11 md:pt-3.5 md:pb-11">
      <AmbientLife />
      <main className="isolate flex min-h-0 flex-1 flex-col overflow-y-auto">
        {/* Keyed by route so every screen fades in. */}
        <div key={pathname} className="animate-screen-in flex min-h-0 flex-1 flex-col">
          {children}
        </div>
      </main>
    </div>
  );
}
