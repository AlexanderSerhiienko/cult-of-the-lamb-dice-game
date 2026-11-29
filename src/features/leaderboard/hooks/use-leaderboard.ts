"use client";

import { useEffect, useState } from "react";
import type { LeaderboardEntry, LeaderboardResponse } from "@/features/leaderboard/types";

export type LeaderboardMode = LeaderboardResponse["mode"];

const LEADERBOARD_LIMIT = 20;

type LeaderboardState = {
  mode: LeaderboardMode;
  entries: LeaderboardEntry[];
  error: string | null;
};

/** Top players for one mode; reloads when the mode changes. */
export function useLeaderboard(mode: LeaderboardMode) {
  const [state, setState] = useState<LeaderboardState | null>(null);

  useEffect(() => {
    let active = true;

    const load = async () => {
      try {
        const response = await fetch(`/api/leaderboard?mode=${mode}&limit=${LEADERBOARD_LIMIT}`);
        if (!response.ok) {
          throw new Error("Failed to load leaderboard");
        }
        const data = (await response.json()) as LeaderboardResponse;
        if (active) {
          setState({ mode, entries: data.entries, error: null });
        }
      } catch (requestError) {
        if (active) {
          const message = requestError instanceof Error ? requestError.message : "Unknown error";
          setState({ mode, entries: [], error: message });
        }
      }
    };

    void load();
    return () => {
      active = false;
    };
  }, [mode]);

  const current = state?.mode === mode ? state : null;

  return {
    loading: current === null,
    entries: current?.entries ?? [],
    error: current?.error ?? null,
  };
}
