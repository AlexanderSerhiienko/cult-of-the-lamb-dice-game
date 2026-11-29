"use client";

import type { ReactNode } from "react";
import { Banner } from "@/components/ui/banner";
import { ONLINE_UI_STATUS, type OnlineUiStatus } from "@/features/online/types";

type OnlineStatusBannerProps = {
  status: OnlineUiStatus;
  opponentDisconnectSecondsLeft: number | null;
  error: string | null;
};

/** The connection message for a status, or null when everything is fine. */
export function getOnlineStatusMessage(params: OnlineStatusBannerProps): ReactNode | null {
  const { status, error, opponentDisconnectSecondsLeft } = params;

  switch (status) {
    case ONLINE_UI_STATUS.OPPONENT_LEFT:
      return "Opponent left the match. You win immediately.";
    case ONLINE_UI_STATUS.SYNC_ERROR:
      return error ?? "Game state sync failed. Please try again.";
    case ONLINE_UI_STATUS.SERVICE_UNAVAILABLE:
      return error ?? "Realtime service is unavailable. Reconnecting...";
    case ONLINE_UI_STATUS.OPPONENT_DISCONNECTED:
      return (
        <>
          Opponent disconnected. Waiting for reconnect: {opponentDisconnectSecondsLeft ?? 0}s. After
          timeout, win is granted automatically.
        </>
      );
    case ONLINE_UI_STATUS.LOADING:
    case ONLINE_UI_STATUS.CONNECTING:
      return "Connecting to realtime service...";
    case ONLINE_UI_STATUS.RECONNECTING:
      return "Connection interrupted. Retrying...";
    default:
      return null;
  }
}

export function OnlineStatusBanner({
  status,
  opponentDisconnectSecondsLeft,
  error,
}: OnlineStatusBannerProps) {
  const message = getOnlineStatusMessage({ status, opponentDisconnectSecondsLeft, error });
  if (!message) {
    return null;
  }

  return <Banner>{message}</Banner>;
}
