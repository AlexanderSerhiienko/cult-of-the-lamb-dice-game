/* The rank ladder, shared by the server (rating) and the UI (ranked screens). */
export const RANK_TIER = {
  BRONZE: "Bronze",
  SILVER: "Silver",
  GOLD: "Gold",
  PLATINUM: "Platinum",
  DIAMOND: "Diamond",
  MASTER: "Master",
} as const;

export type RankTier = (typeof RANK_TIER)[keyof typeof RANK_TIER];

export const RANK_TIERS: Array<{
  rank: RankTier;
  minMmr: number;
  maxMmr: number | null;
}> = [
  { rank: RANK_TIER.BRONZE, minMmr: 0, maxMmr: 299 },
  { rank: RANK_TIER.SILVER, minMmr: 300, maxMmr: 599 },
  { rank: RANK_TIER.GOLD, minMmr: 600, maxMmr: 899 },
  { rank: RANK_TIER.PLATINUM, minMmr: 900, maxMmr: 1199 },
  { rank: RANK_TIER.DIAMOND, minMmr: 1200, maxMmr: 1499 },
  { rank: RANK_TIER.MASTER, minMmr: 1500, maxMmr: null },
];

/** The rank after `rank`, or null at the top of the ladder. */
export function getNextRankTier(rank: string): RankTier | null {
  const index = RANK_TIERS.findIndex((tier) => tier.rank === rank);
  return index >= 0 && index < RANK_TIERS.length - 1 ? RANK_TIERS[index + 1].rank : null;
}
