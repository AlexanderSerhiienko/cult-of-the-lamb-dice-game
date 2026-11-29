import { Chip } from "@/components/ui/chip";
import type { LeaderboardEntry } from "@/features/leaderboard/types";
import { cx } from "@/lib/cx";

const numberFormat = new Intl.NumberFormat("en-US");

/* Columns that only fit on desktop; the phone shows them as one line under the name. */
const WIDE_CELL = "hidden md:table-cell";
const HEAD_CELL = "h-10 px-4 text-[15px] font-normal whitespace-nowrap text-bone-2 italic";
const NUMBER_HEAD = cx(HEAD_CELL, "text-right");
const NUMBER_CELL = "px-4 text-right whitespace-nowrap tabular-nums";
/* Win rate stays on the phone, where it is the row's big number. */
const WIN_RATE_CELL = cx(
  NUMBER_CELL,
  "font-disp text-2xl leading-none md:font-body md:text-[17px] md:leading-normal",
);
const STAT_CELL = cx(NUMBER_CELL, WIDE_CELL, "text-[17px]");

type LeaderboardTableProps = {
  entries: LeaderboardEntry[];
  /** Your row is outlined in red. */
  currentUserId: string | null;
};

/** Desktop: a full table. Phone: rank, name with a summary line, and win rate. */
export function LeaderboardTable({ entries, currentUserId }: LeaderboardTableProps) {
  return (
    <table className="w-full border-collapse">
      <thead className="hidden md:table-header-group">
        <tr className="border-b border-line">
          <th scope="col" className={cx(HEAD_CELL, "w-14 pl-5 text-left")}>
            #
          </th>
          <th scope="col" className={cx(HEAD_CELL, "text-left")}>
            Player
          </th>
          <th scope="col" className={NUMBER_HEAD}>
            Games
          </th>
          <th scope="col" className={NUMBER_HEAD}>
            W / L / D
          </th>
          <th scope="col" className={NUMBER_HEAD}>
            Win rate
          </th>
          <th scope="col" className={NUMBER_HEAD}>
            Best score
          </th>
          <th scope="col" className={cx(NUMBER_HEAD, "pr-5")}>
            Total score
          </th>
        </tr>
      </thead>
      <tbody>
        {entries.map((entry, index) => {
          const isYou = entry.userId === currentUserId;
          return (
            <tr
              key={entry.userId}
              aria-current={isYou ? "true" : undefined}
              className={cx(
                "h-[62px] md:h-[43px]",
                isYou ? "outline-2 -outline-offset-2 outline-red" : "border-b border-line",
              )}
            >
              <td className="w-10 pl-3 font-disp text-2xl leading-none md:w-14 md:pl-5">
                {index + 1}
              </td>
              {/* w-full + max-w-0: the name column takes the free width and truncates instead of growing. */}
              <td className="w-full max-w-0 px-3 text-left">
                <span className="flex min-w-0 items-center gap-3">
                  <span className="min-w-0 truncate text-[19px] leading-tight">
                    {entry.displayName}
                  </span>
                  {isYou ? <Chip variant="outline">You</Chip> : null}
                </span>
                <span className="block truncate text-[13px] text-bone-2 md:hidden">
                  {entry.games} games · {entry.wins}/{entry.losses}/{entry.draws} · best{" "}
                  {entry.bestScore} · total {numberFormat.format(entry.totalScore)}
                </span>
              </td>
              <td className={STAT_CELL}>{entry.games}</td>
              <td className={STAT_CELL}>
                {entry.wins}/{entry.losses}/{entry.draws}
              </td>
              <td className={WIN_RATE_CELL}>{entry.winRate}%</td>
              <td className={STAT_CELL}>{entry.bestScore}</td>
              <td className={cx(STAT_CELL, "pr-5")}>{numberFormat.format(entry.totalScore)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
