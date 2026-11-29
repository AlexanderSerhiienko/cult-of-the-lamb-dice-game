import type { RankTier } from "@/shared/ranked/tiers";

export { RANK_TIER, RANK_TIERS, type RankTier } from "@/shared/ranked/tiers";

export const RANKED_MATCH_OUTCOME = {
  WIN: "win",
  LOSE: "lose",
  DRAW: "draw",
} as const;

export type RankedMatchOutcome = (typeof RANKED_MATCH_OUTCOME)[keyof typeof RANKED_MATCH_OUTCOME];

export const RANKED_MATCH_END_REASON = {
  NORMAL: "normal",
  TIMEOUT: "timeout",
  DISCONNECT: "disconnect",
  LEAVE: "leave",
  DRAW: "draw",
} as const;

export type RankedMatchEndReason =
  (typeof RANKED_MATCH_END_REASON)[keyof typeof RANKED_MATCH_END_REASON];

export type RankedProfile = {
  userId: string;
  mmr: number;
  rank: RankTier;
  progressPct: number;
  rankFloorMmr: number;
  nextRankMmr: number | null;
  wins: number;
  losses: number;
  draws: number;
};

export type RankedQueueState = {
  searching: boolean;
  joinedAt: number | null;
  mmr: number | null;
};

export type RankedMatchResultSummary = {
  matchId: string;
  roomId: string;
  rank: RankTier;
  mmrBefore: number;
  mmrAfter: number;
  mmrDelta: number;
};
