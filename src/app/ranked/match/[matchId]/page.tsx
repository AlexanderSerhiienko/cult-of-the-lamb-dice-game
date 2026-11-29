"use client";

import { useParams } from "next/navigation";
import { OnlineGameContent } from "@/features/online/components/online-game-content";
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

  const timeoutMessage = socket.timeoutNotice
    ? `${
        socket.timeoutNotice.userId === userId
          ? "Move auto-placed after timeout"
          : "Opponent timed out. Auto-move applied"
      } · ${socket.timeoutNotice.strikeCount}/${socket.timeoutNotice.strikeLimit} strikes`
    : null;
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

  if (status !== "authenticated") {
    return (
      <section className="rounded-xl border border-slate-800 bg-slate-900/60 p-6">
        <p className="text-sm text-slate-300">Sign in first to access ranked matches.</p>
      </section>
    );
  }

  if (!canRun) {
    return (
      <section className="rounded-xl border border-slate-800 bg-slate-900/60 p-6">
        <p className="text-sm text-slate-300">Loading ranked match...</p>
        {error ? <p className="mt-3 text-sm text-rose-300">{error}</p> : null}
      </section>
    );
  }

  if (!mySeat) {
    return (
      <section className="rounded-xl border border-slate-800 bg-slate-900/60 p-6">
        <OnlineStatusBanner
          status={socket.status}
          opponentDisconnectSecondsLeft={reconnectSecondsLeft}
          error={socket.error}
        />
      </section>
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
