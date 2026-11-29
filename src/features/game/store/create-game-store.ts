import { createStore, type StoreApi } from "zustand/vanilla";
import { BOT_DIFFICULTY, GAME_MODE } from "@/features/game/core/types";
import { createGameStoreActions } from "@/features/game/store/actions/create-game-store-actions";
import {
  createDefaultGameStoreDependencies,
  type GameStoreDependencies,
} from "@/features/game/store/game-store-deps";
import { createInitialGameStoreState } from "@/features/game/store/state/create-initial-game-store-state";
import { readBotDifficulty } from "@/features/game/store/storage/bot-difficulty-storage";
import { readSoundEnabled } from "@/features/game/store/storage/sound-storage";
import type { GameStore, GameStoreState } from "@/features/game/store/types/game-store";

export type CreateGameStoreOptions = {
  initialState?: Partial<GameStoreState>;
  deps?: Partial<GameStoreDependencies>;
  /**
   * Start from the difficulty and sound saved on this device (default). The app's shared store
   * starts from defaults instead, so the server render matches, and loads them after mount.
   */
  readStoredPreferences?: boolean;
};

export function createGameStore(options: CreateGameStoreOptions = {}): StoreApi<GameStore> {
  const deps = {
    ...createDefaultGameStoreDependencies(),
    ...options.deps,
  };
  const readStored = options.readStoredPreferences ?? true;
  const initialState = {
    ...createInitialGameStoreState({
      botDifficulty: readStored ? readBotDifficulty() : BOT_DIFFICULTY.MEDIUM,
      soundEnabled: readStored ? readSoundEnabled() : true,
      gameMode: GAME_MODE.PVB,
    }),
    ...options.initialState,
  };

  return createStore<GameStore>((set, get) => ({
    ...initialState,
    ...createGameStoreActions({ set, get, deps }),
  }));
}
