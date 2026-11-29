"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createRoom, joinRoom } from "@/features/online/api";
import { isRoomCode } from "@/features/online/invite-link";

function toMessage(error: unknown, fallback: string) {
  return error instanceof Error ? error.message : fallback;
}

/** Create a room or join one by code, then go to its lobby. */
export function useOnlineEntry() {
  const router = useRouter();
  const [joinCode, setJoinCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function run(action: () => Promise<{ room: { id: string } }>, fallback: string) {
    setError(null);
    setBusy(true);
    try {
      const room = await action();
      router.push(`/online/room/${room.room.id}`);
    } catch (actionError) {
      setError(toMessage(actionError, fallback));
    } finally {
      setBusy(false);
    }
  }

  const canJoin = !busy && isRoomCode(joinCode);

  return {
    joinCode,
    setJoinCode,
    error,
    busy,
    canJoin,
    create: () => run(createRoom, "Failed to create room"),
    join: () => {
      if (canJoin) {
        void run(() => joinRoom(joinCode), "Failed to join room");
      }
    },
  };
}
