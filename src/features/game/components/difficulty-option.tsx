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

/* A native radio inside a label: row on phones and tablets, card with the die in the sun on wide screens. */
export function DifficultyOption({
  value,
  label,
  description,
  face,
  checked,
  onSelect,
}: DifficultyOptionProps) {
  return (
    <label className="relative flex min-h-[92px] cursor-pointer items-center gap-3 border-[1.5px] border-line-calm bg-plate-calm px-3.5 py-3 transition-colors hover:border-red has-checked:border-2 has-checked:border-red has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-red-text wide:h-[300px] wide:w-[290px] wide:flex-col wide:gap-2.5 wide:border-2 wide:border-bone wide:bg-plate wide:px-[22px] wide:pt-[22px] wide:pb-6 wide:text-center wide:hatch-shadow wide:has-checked:border-[3px] wide:has-checked:hatch-shadow-red">
      <input
        type="radio"
        name="bot-difficulty"
        value={value}
        checked={checked}
        onChange={() => onSelect(value)}
        className="sr-only"
      />
      <span className="relative grid shrink-0 place-items-center wide:size-[150px]">
        <Sunburst className="hidden wide:block" />
        <span className="relative">
          <Die value={face} size="choice" />
        </span>
      </span>
      <span className="flex min-w-0 flex-col gap-0.5 wide:items-center wide:gap-2.5">
        <span className="font-disp text-[23px] leading-none wide:text-[40px]">{label}</span>
        <span className="text-[14.5px] leading-tight text-bone-2 wide:text-base">
          {description}
        </span>
      </span>
    </label>
  );
}
