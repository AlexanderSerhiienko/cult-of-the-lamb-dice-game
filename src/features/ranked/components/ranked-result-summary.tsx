import { ProgressBar } from "@/components/ui/progress-bar";
import { RankBadge } from "@/features/ranked/components/rank-badge";
import { getNextRankTier } from "@/shared/ranked/tiers";

type RankedResultSummaryProps = {
  rank: string;
  mmrDelta: number;
  mmrAfter: number;
  progressPct: number;
  nextRankMmr: number | null;
};

function formatDelta(delta: number) {
  return delta > 0 ? `+${delta}` : delta < 0 ? `−${Math.abs(delta)}` : "±0";
}

/** MMR change and progress to the next rank, under a ranked result. */
export function RankedResultSummary({
  rank,
  mmrDelta,
  mmrAfter,
  progressPct,
  nextRankMmr,
}: RankedResultSummaryProps) {
  const nextRank = getNextRankTier(rank);

  return (
    <div className="flex w-full flex-col gap-2 border-t border-line pt-4 text-left">
      <div className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-2 text-[15px] text-bone-2">
          <RankBadge rank={rank} />
          Rank progress
        </span>
        <span className="whitespace-nowrap">
          <b className="font-disp text-[34px] leading-none font-normal">{formatDelta(mmrDelta)}</b>{" "}
          MMR
        </span>
      </div>
      <ProgressBar
        percent={progressPct}
        label={`Progress to ${nextRank ?? "the top rank"}`}
        size="lg"
      />
      <div className="flex items-center justify-between gap-3 text-[15px] leading-snug text-bone-2">
        <span>
          {mmrAfter}
          {nextRankMmr !== null ? ` / ${nextRankMmr}` : ""} MMR
        </span>
        {nextRank && nextRankMmr !== null ? (
          <span>
            {nextRankMmr - mmrAfter} to {nextRank}
          </span>
        ) : (
          <span>Top rank</span>
        )}
      </div>
    </div>
  );
}
