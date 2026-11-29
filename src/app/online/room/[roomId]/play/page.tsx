"use client";

import { useParams, useSearchParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { SignInNotice } from "@/components/auth/sign-in-notice";
import { ScreenLayout } from "@/components/layout/screen-layout";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { useGameStore } from "@/features/game/store/use-game-store";
import { OnlineGameContent } from "@/features/online/components/online-game-content";
import {
  getOnlineStatusMessage,
  OnlineStatusBanner,
} from "@/features/online/components/online-status-banner";
import { useLeaveMatch } from "@/features/online/hooks/use-leave-match";
import { useOnlineRoomSocket } from "@/features/online/hooks/use-online-room-socket";
import { useRoomSnapshot } from "@/features/online/hooks/use-room-snapshot";
import { isOnlineInteractionBlocked, ONLINE_UI_STATUS } from "@/features/online/types";
import { useSecondsUntil } from "@/hooks/use-seconds-until";

const TITLE = "Online match";

export default function OnlinePlayPage() {
  const { data: session, status } = useSession();
  const params = useParams<{ roomId: string }>();
  const searchParams = useSearchParams();
  const matchId = searchParams.get("matchId");
  const mySeat = useGameStore((state) => state.onlineMySeat);

  const roomId = typeof params.roomId === "string" ? params.roomId : null;
  const userId = session?.user?.id;
  const canRun = status === "authenticated" && roomId !== null && !!matchId && !!userId;

  const socket = useOnlineRoomSocket({
    roomId: canRun ? roomId : "",
    matchId: canRun ? matchId : "",
    userId: canRun ? userId : "",
    enabled: canRun,
  });
  const room = useRoomSnapshot(canRun ? roomId : null);
  const opponent = room?.members.find(
    (member) => member.userId !== userId && member.leftAt === null,
  );
  const reconnectSecondsLeft = useSecondsUntil(socket.opponentDisconnectDeadlineMs);
  const leaveMatch = useLeaveMatch(roomId);

  if (status === "unauthenticated") {
    return (
      <ScreenLayout title={TITLE} showAccount={false}>
        <SignInNotice message="Sign in to rejoin this match." />
      </ScreenLayout>
    );
  }

  if (!roomId || !matchId) {
    return (
      <ScreenLayout
        title={TITLE}
        lead="This match link is incomplete."
        actions={
          <Button variant="primary" href="/online">
            Create or join another room
          </Button>
        }
      />
    );
  }

  const statusParams = {
    status: socket.status,
    opponentDisconnectSecondsLeft: reconnectSecondsLeft,
    error: socket.error,
  };

  if (!canRun || !mySeat || !userId) {
    const statusMessage = canRun ? getOnlineStatusMessage(statusParams) : null;
    return (
      <ScreenLayout
        title={TITLE}
        lead={
          canRun
            ? statusMessage
              ? undefined
              : "Connecting to the match..."
            : "Loading online match..."
        }
        actions={
          <Button onClick={leaveMatch.leave} disabled={leaveMatch.isLeaving}>
            {leaveMatch.isLeaving ? "Leaving..." : "Leave match"}
          </Button>
        }
      >
        {statusMessage ? <OnlineStatusBanner {...statusParams} /> : null}
        {leaveMatch.error ? <Banner>{leaveMatch.error}</Banner> : null}
      </ScreenLayout>
    );
  }

  return (
    <OnlineGameContent
      mySeat={mySeat}
      userId={userId}
      onSelectColumn={socket.sendMove}
      mode={{ title: "Private room", detail: room?.room.code }}
      opponentName={opponent?.name ?? undefined}
      kind="private"
      roomId={roomId}
      opponentLeft={socket.status === ONLINE_UI_STATUS.OPPONENT_LEFT}
      interactionBlocked={isOnlineInteractionBlocked(socket.status)}
      opponentOffline={socket.status === ONLINE_UI_STATUS.OPPONENT_DISCONNECTED}
      banner={
        getOnlineStatusMessage(statusParams) ? <OnlineStatusBanner {...statusParams} /> : null
      }
    />
  );
}
