"use client";

import { create } from "zustand";
import { readStoredBoolean, writeStoredBoolean } from "@/lib/local-storage";

const REDUCE_MOTION_KEY = "knucklebones.reduceMotion";
const SCORE_PREVIEW_KEY = "knucklebones.scorePreview";

type DisplaySettings = {
  /** Cut dice shake, burn and spin animations short. */
  reduceMotion: boolean;
  /** Show +N on the target column and -N on the dice it would destroy. */
  scorePreview: boolean;
  setReduceMotion: (value: boolean) => void;
  setScorePreview: (value: boolean) => void;
  /** Applies the values saved on this device; called after mount so the server render matches. */
  loadStored: () => void;
};

/** Display preferences saved on this device. Sound lives in the game store, which plays it. */
export const useDisplaySettings = create<DisplaySettings>((set) => ({
  reduceMotion: false,
  scorePreview: true,
  setReduceMotion: (value) => {
    writeStoredBoolean(REDUCE_MOTION_KEY, value);
    set({ reduceMotion: value });
  },
  setScorePreview: (value) => {
    writeStoredBoolean(SCORE_PREVIEW_KEY, value);
    set({ scorePreview: value });
  },
  loadStored: () => {
    set({
      reduceMotion: readStoredBoolean(REDUCE_MOTION_KEY, false),
      scorePreview: readStoredBoolean(SCORE_PREVIEW_KEY, true),
    });
  },
}));
