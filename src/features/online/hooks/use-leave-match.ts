"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { leaveRoom } from "@/features/online/api";

/** Leaves a private room (forfeiting a running match) and goes home; stays put and reports a failure. */
export function useLeaveMatch(roomId: string | null) {
  const router = useRouter();
  const [isLeaving, setIsLeaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function leave() {
    if (isLeaving) {
      return;
    }
    if (!roomId) {
      router.push("/");
      return;
    }
    setError(null);
    setIsLeaving(true);
    try {
      await leaveRoom(roomId);
      router.push("/");
    } catch (leaveError) {
      setError(leaveError instanceof Error ? leaveError.message : "Failed to leave the match");
      setIsLeaving(false);
    }
  }

  return { leave, isLeaving, error };
}
