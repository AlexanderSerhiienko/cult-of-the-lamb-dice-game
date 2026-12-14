"use client";

import { ScreenLayout } from "@/components/layout/screen-layout";
import { Button } from "@/components/ui/button";
import { BOT_DIFFICULTY, type BotDifficulty, type DieValue } from "@/features/game/core/types";
import { DifficultyOption } from "@/features/game/components/difficulty-option";
import { useGameStore } from "@/features/game/store/use-game-store";

const OPTIONS: Array<{
  value: BotDifficulty;
  label: string;
  description: string;
  face: DieValue;
}> = [
  {
    value: BOT_DIFFICULTY.EASY,
    label: "Easy",
    description: "Plays loosely. Good for learning the rules.",
    face: 2,
  },
  {
    value: BOT_DIFFICULTY.MEDIUM,
    label: "Medium",
    description: "Builds matches and takes the easy hits.",
    face: 4,
  },
  {
    value: BOT_DIFFICULTY.HARD,
    label: "Hard",
    description: "Weighs every column and rarely misses.",
    face: 5,
  },
  {
    value: BOT_DIFFICULTY.EXPERT,
    label: "Expert",
    description: "Reads the table two moves ahead. The sharpest of the bots.",
    face: 6,
  },
];

export default function BotDifficultyPage() {
  const botDifficulty = useGameStore((state) => state.botDifficulty);
  const setBotDifficulty = useGameStore((state) => state.setBotDifficulty);

  return (
    <ScreenLayout
      title="Play vs Bot"
      lead="Choose how hard the bot plays."
      actions={
        <Button variant="primary" href="/game/bot" className="w-full md:w-auto">
          Start game
        </Button>
      }
    >
      <fieldset className="flex flex-col gap-3 md:w-[560px] wide:w-auto wide:flex-row wide:gap-6">
        <legend className="sr-only">Bot difficulty</legend>
        {OPTIONS.map((option) => (
          <DifficultyOption
            key={option.value}
            {...option}
            checked={botDifficulty === option.value}
            onSelect={setBotDifficulty}
          />
        ))}
      </fieldset>
    </ScreenLayout>
  );
}
