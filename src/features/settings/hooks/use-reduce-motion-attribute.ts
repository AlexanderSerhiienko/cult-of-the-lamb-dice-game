"use client";

import { useEffect } from "react";
import { useDisplaySettings } from "@/features/settings/store/use-display-settings";

/** Mirrors the "Reduce motion" setting onto <html data-reduce-motion>, which globals.css acts on. */
export function useReduceMotionAttribute() {
  const reduceMotion = useDisplaySettings((state) => state.reduceMotion);

  useEffect(() => {
    const root = document.documentElement;
    if (reduceMotion) {
      root.dataset.reduceMotion = "";
    } else {
      delete root.dataset.reduceMotion;
    }
  }, [reduceMotion]);
}
