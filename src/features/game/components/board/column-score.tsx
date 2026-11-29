import { cx } from "@/lib/cx";

export type ColumnScoreTone = "normal" | "target" | "muted";

type ColumnScoreProps = {
  score: number;
  tone: ColumnScoreTone;
  /** "+N" the rolled die would add here. */
  gain?: number | null;
  /** "−N" this column would lose to the opponent's die. */
  loss?: number | null;
};

const TONE_CLASS: Record<ColumnScoreTone, string> = {
  normal: "text-bone md:bg-bone md:text-soot",
  target: "text-red-text",
  muted: "text-ash",
};

/* Phone: a bare number. Desktop: a bone tab under the column. */
export function ColumnScore({ score, tone, gain, loss }: ColumnScoreProps) {
  return (
    <span
      className={cx(
        "relative flex h-[26px] items-center justify-center gap-2 font-disp text-[25px] leading-none md:h-[34px] md:min-w-[52px] md:gap-1.5 md:px-[11px] md:text-2xl",
        TONE_CLASS[tone],
      )}
    >
      <b key={score} className="animate-score-pop font-normal">
        {score}
      </b>
      {gain ? <em className="font-body text-[17px] not-italic text-red-text">+{gain}</em> : null}
      {loss ? (
        <em className="font-body text-[17px] text-red-text md:absolute md:top-1/2 md:left-full md:ml-[7px] md:-translate-y-1/2 md:text-[19px]">
          &minus;{loss}
        </em>
      ) : null}
    </span>
  );
}
