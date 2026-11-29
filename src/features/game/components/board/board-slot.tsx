import type { DieValue } from "@/features/game/core/types";
import { Die, type DieTone } from "@/features/game/components/die";
import { Splinters } from "@/features/game/components/board/splinters";
import { cx } from "@/lib/cx";

type BoardSlotProps = {
  slotKey: string;
  value: DieValue | undefined;
  tone: DieTone;
  dimmed: boolean;
  /** Preview of the rolled die landing here. */
  ghostValue: DieValue | null;
  isImpact: boolean;
  /** A die that was just destroyed here, shown burning while it fades out. */
  removedValue: DieValue | undefined;
  onImpactEnd: (slotKey: string) => void;
  onRemovedEnd: (slotKey: string) => void;
};

export function BoardSlot({
  slotKey,
  value,
  tone,
  dimmed,
  ghostValue,
  isImpact,
  removedValue,
  onImpactEnd,
  onRemovedEnd,
}: BoardSlotProps) {
  return (
    <span
      className={cx(
        "relative grid size-(--slot) place-items-center md:border-[1.5px] md:border-dashed md:border-line-dim",
        isImpact && "animate-slot-impact",
      )}
      onAnimationEnd={(event) => {
        if (isImpact && event.target === event.currentTarget) {
          onImpactEnd(slotKey);
        }
      }}
    >
      {value !== undefined ? (
        <Die value={value} tone={tone} dimmed={dimmed} />
      ) : removedValue !== undefined ? (
        <>
          <Die
            value={removedValue}
            tone="burned"
            className="animate-die-remove"
            onAnimationEnd={() => onRemovedEnd(slotKey)}
          />
          <Splinters />
        </>
      ) : ghostValue !== null ? (
        <Die value={ghostValue} tone="ghost" />
      ) : null}
    </span>
  );
}
