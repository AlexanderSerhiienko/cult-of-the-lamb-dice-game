import { Sunburst } from "@/components/art/sunburst";
import { Die } from "@/features/game/components/die";

export type MatchOutcome = "win" | "loss" | "draw";

/** Picture above the result title: a die in the sun (win), a burned die (loss), a pair (draw). */
export function ResultArt({ outcome }: { outcome: MatchOutcome }) {
  return (
    <div aria-hidden className="grid h-24 place-items-center md:h-[120px]">
      {outcome === "win" ? (
        <div className="relative grid size-24 place-items-center md:size-[120px]">
          <Sunburst />
          <span className="relative">
            <Die value={6} size="art" />
          </span>
        </div>
      ) : outcome === "loss" ? (
        <Die value={5} size="art" tone="burned" />
      ) : (
        <div className="flex gap-3">
          <Die value={3} size="art" />
          <Die value={3} size="art" />
        </div>
      )}
    </div>
  );
}
