import { Eyebrow } from "@/components/ui/eyebrow";
import { ProgressBar } from "@/components/ui/progress-bar";
import type { RankedProfileApi } from "@/features/ranked/api";
import { getNextRankTier } from "@/shared/ranked/tiers";

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col gap-1">
      <b className="font-disp text-[34px] leading-none font-normal md:text-[40px]">{value}</b>
      <span className="text-[15px] leading-none text-bone-2 italic">{label}</span>
    </div>
  );
}

/** Current rank, MMR with progress to the next rank, and the win / loss / draw record. */
export function RankCard({ profile }: { profile: RankedProfileApi }) {
  const nextRank = getNextRankTier(profile.rank);
  const toNext =
    profile.nextRankMmr !== null && nextRank
      ? `${profile.nextRankMmr - profile.mmr} MMR to ${nextRank}`
      : "Top of the ladder";

  return (
    <div className="flex flex-col gap-4 md:gap-5">
      <div className="flex flex-col gap-2">
        <Eyebrow>Current rank</Eyebrow>
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-disp text-5xl leading-none md:text-[64px]">{profile.rank}</h2>
          <p className="flex items-baseline gap-1.5 text-[17px] whitespace-nowrap text-bone-2">
            <b className="font-disp text-5xl leading-none font-normal text-bone md:text-[56px]">
              {profile.mmr}
            </b>
            MMR
          </p>
        </div>
        <ProgressBar
          size="lg"
          percent={profile.progressPct}
          label={`Progress to ${nextRank ?? "the top"}`}
        />
        <p className="text-[15px] text-bone-2">{toNext}</p>
      </div>
      <div className="flex gap-10 md:gap-12">
        <Stat value={profile.wins} label="Wins" />
        <Stat value={profile.losses} label="Losses" />
        <Stat value={profile.draws} label="Draws" />
      </div>
    </div>
  );
}
