"use client";

import { useEffect } from "react";
import { useGameStore } from "@/features/game/store/use-game-store";
import { useDisplaySettings } from "@/features/settings/store/use-display-settings";

/*
 * Loads the preferences saved on this device once the app has hydrated, and mirrors
 * "Reduce motion" onto <html data-reduce-motion>, which globals.css acts on.
 */
export function useStoredPreferences() {
  const loadGamePreferences = useGameStore((state) => state.loadStoredPreferences);
  const loadDisplaySettings = useDisplaySettings((state) => state.loadStored);
  const reduceMotion = useDisplaySettings((state) => state.reduceMotion);

  useEffect(() => {
    loadGamePreferences();
    loadDisplaySettings();
  }, [loadGamePreferences, loadDisplaySettings]);

  useEffect(() => {
    const root = document.documentElement;
    if (reduceMotion) {
      root.dataset.reduceMotion = "";
    } else {
      delete root.dataset.reduceMotion;
    }
  }, [reduceMotion]);
}
