"use client";

import { IconButton } from "@/components/ui/icon-button";
import { SoundOffIcon, SoundOnIcon } from "@/components/ui/icons";
import { useGameStore } from "@/features/game/store/use-game-store";

export function SoundToggle() {
  const soundEnabled = useGameStore((state) => state.soundEnabled);
  const setSoundEnabled = useGameStore((state) => state.setSoundEnabled);

  return (
    <IconButton
      label="Sound"
      aria-pressed={soundEnabled}
      icon={soundEnabled ? <SoundOnIcon /> : <SoundOffIcon />}
      onClick={() => setSoundEnabled(!soundEnabled)}
    />
  );
}
