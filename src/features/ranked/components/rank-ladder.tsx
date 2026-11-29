import { Chip } from "@/components/ui/chip";
import { Eyebrow } from "@/components/ui/eyebrow";
import { RANKED_TIMEOUT_STRIKE_LIMIT, RANKED_TURN_SECONDS } from "@/features/ranked/constants";
import { RANK_TIERS } from "@/shared/ranked/tiers";
import { cx } from "@/lib/cx";

const LADDER = [...RANK_TIERS].reverse();

/** All ranks from the top, your rank outlined in red, and the ranked turn rules under them. */
export function RankLadder({ currentRank }: { currentRank: string }) {
  return (
    <div className="flex flex-col gap-2 md:gap-3">
      <Eyebrow>Ranks</Eyebrow>
      <ol>
        {LADDER.map((tier) => {
          const isCurrent = tier.rank === currentRank;
          return (
            <li
              key={tier.rank}
              aria-current={isCurrent ? "true" : undefined}
              className={cx(
                "flex h-9 items-center gap-3 px-3 md:h-10",
                isCurrent ? "border-2 border-red" : "border-b border-line",
              )}
            >
              <span className="font-disp text-xl leading-none md:text-[22px]">{tier.rank}</span>
              {isCurrent ? <Chip variant="outline">You</Chip> : null}
              <span className="ml-auto text-[15px] text-bone-2">
                {tier.maxMmr === null ? `${tier.minMmr}+` : tier.minMmr} MMR
              </span>
            </li>
          );
        })}
      </ol>
      <p className="text-[15px] leading-snug text-bone-2 italic">
        {RANKED_TURN_SECONDS} seconds per turn. After a timeout the move is auto-placed;{" "}
        {RANKED_TIMEOUT_STRIKE_LIMIT} timeouts lose the match.
      </p>
    </div>
  );
}
