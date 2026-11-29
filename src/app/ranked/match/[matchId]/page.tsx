"use client";

import { useParams } from "next/navigation";
import { OnlineGameContent } from "@/features/online/components/online-game-content";
import { SignInNotice } from "@/components/auth/sign-in-notice";
import { ScreenLayout } from "@/components/layout/screen-layout";
import { Banner } from "@/components/ui/banner";
import {
  getOnlineStatusMessage,
  OnlineStatusBanner,
} from "@/features/online/components/online-status-banner";
import { isOnlineInteractionBlocked, ONLINE_UI_STATUS } from "@/features/online/types";
import { RankedResultSummary } from "@/features/ranked/components/ranked-result-summary";
import { RANKED_TURN_SECONDS } from "@/features/ranked/constants";
import { useRankedProfile } from "@/features/ranked/hooks/use-ranked-profile";
import { useRankedMatchPage } from "@/features/ranked/hooks/use-ranked-match-page";
import { getTimeoutMessage } from "@/features/ranked/timeout-message";

const TITLE = "Ranked match";

export default function RankedMatchPage() {
  const params = useParams<{ matchId: string }>();
  const {
    status,
    userId,
    mySeat,
    error,
    result,
    profile,
    socket,
    canRun,
    reconnectSecondsLeft,
    turnSecondsLeft,
  } = useRankedMatchPage(params.matchId);
  const startingProfile = useRankedProfile(status === "authenticated");

  const timeoutMessage = getTimeoutMessage(socket.timeoutNotice, userId ?? null);
  const statusParams = {
    status: socket.status,
    opponentDisconnectSecondsLeft: reconnectSecondsLeft,
    error: socket.error,
  };
  const banner = getOnlineStatusMessage(statusParams) ? (
    <OnlineStatusBanner {...statusParams} />
  ) : timeoutMessage ? (
    <Banner>{timeoutMessage}</Banner>
  ) : null;
  const resultDetails =
    result && profile ? (
      <RankedResultSummary
        rank={profile.rank}
        mmrDelta={result.mmrDelta}
        mmrAfter={result.mmrAfter}
        progressPct={profile.progressPct}
        nextRankMmr={profile.nextRankMmr}
      />
    ) : null;

  if (status === "unauthenticated") {
    return (
      <ScreenLayout title={TITLE} showAccount={false}>
        <SignInNotice message="Sign in first to access ranked matches." />
      </ScreenLayout>
    );
  }

  if (!canRun || !mySeat) {
    const statusMessage = canRun ? getOnlineStatusMessage(statusParams) : null;
    return (
      <ScreenLayout
        title={TITLE}
        lead={
          statusMessage
            ? undefined
            : canRun
              ? "Connecting to the match..."
              : "Loading ranked match..."
        }
        accountShowsRank={false}
      >
        {statusMessage ? <OnlineStatusBanner {...statusParams} /> : null}
        {error ? <Banner>{error}</Banner> : null}
      </ScreenLayout>
    );
  }

  return (
    <OnlineGameContent
      mySeat={mySeat}
      userId={userId ?? ""}
      onSelectColumn={socket.sendMove}
      mode={{ title: "Ranked 1v1", detail: (profile ?? startingProfile)?.rank }}
      banner={banner}
      interactionBlocked={isOnlineInteractionBlocked(socket.status)}
      opponentOffline={socket.status === ONLINE_UI_STATUS.OPPONENT_DISCONNECTED}
      turnTimer={
        turnSecondsLeft === null
          ? null
          : { secondsLeft: turnSecondsLeft, totalSeconds: RANKED_TURN_SECONDS }
      }
      kind="ranked"
      opponentLeft={socket.status === ONLINE_UI_STATUS.OPPONENT_LEFT}
      resultDetails={resultDetails}
    />
  );
}
