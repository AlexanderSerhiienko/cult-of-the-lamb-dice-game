import { Sunburst } from "@/components/art/sunburst";
import type { BotDifficulty, DieValue } from "@/features/game/core/types";
import { Die } from "@/features/game/components/die";

type DifficultyOptionProps = {
  value: BotDifficulty;
  label: string;
  description: string;
  /** Face shown on the option: more pips, harder bot. */
  face: DieValue;
  checked: boolean;
  onSelect: (value: BotDifficulty) => void;
};

/* A native radio inside a label: row on phones, card with the die in the sun on desktop. */
export function DifficultyOption({
  value,
  label,
  description,
  face,
  checked,
  onSelect,
}: DifficultyOptionProps) {
  return (
    <label className="relative flex min-h-[92px] cursor-pointer items-center gap-3 border-[1.5px] border-line-calm bg-plate-calm px-3.5 py-3 transition-colors hover:border-red has-checked:border-2 has-checked:border-red has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-red-text md:h-[300px] md:w-[290px] md:flex-col md:gap-2.5 md:border-2 md:border-bone md:bg-plate md:px-[22px] md:pt-[22px] md:pb-6 md:text-center md:hatch-shadow md:has-checked:border-[3px] md:has-checked:hatch-shadow-red">
      <input
        type="radio"
        name="bot-difficulty"
        value={value}
        checked={checked}
        onChange={() => onSelect(value)}
        className="sr-only"
      />
      <span className="relative grid shrink-0 place-items-center md:size-[150px]">
        <Sunburst className="hidden md:block" />
        <span className="relative">
          <Die value={face} size="choice" />
        </span>
      </span>
      <span className="flex min-w-0 flex-col gap-0.5 md:items-center md:gap-2.5">
        <span className="font-disp text-[23px] leading-none md:text-[40px]">{label}</span>
        <span className="text-[14.5px] leading-tight text-bone-2 italic md:text-base">
          {description}
        </span>
      </span>
    </label>
  );
}
