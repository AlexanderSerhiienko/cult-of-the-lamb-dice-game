"use client";

import { useEffect, useState } from "react";
import { fetchRankedProfile, type RankedProfileApi } from "@/features/ranked/api";

/** Loads the signed-in player's ranked profile; `null` until loaded, when disabled or on error. */
export function useRankedProfile(enabled: boolean): RankedProfileApi | null {
  const [profile, setProfile] = useState<RankedProfileApi | null>(null);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    let disposed = false;

    void fetchRankedProfile()
      .then((nextProfile) => {
        if (!disposed) {
          setProfile(nextProfile);
        }
      })
      .catch(() => {
        if (!disposed) {
          setProfile(null);
        }
      });

    return () => {
      disposed = true;
    };
  }, [enabled]);

  return enabled ? profile : null;
}
