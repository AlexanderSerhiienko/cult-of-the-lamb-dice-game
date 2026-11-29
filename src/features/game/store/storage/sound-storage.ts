import { readStoredBoolean, writeStoredBoolean } from "@/lib/local-storage";

const SOUND_ENABLED_STORAGE_KEY = "knucklebones.soundEnabled";

export function readSoundEnabled(): boolean {
  return readStoredBoolean(SOUND_ENABLED_STORAGE_KEY, true);
}

export function writeSoundEnabled(enabled: boolean): void {
  writeStoredBoolean(SOUND_ENABLED_STORAGE_KEY, enabled);
}
