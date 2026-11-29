"use client";

import { useEffect, useState } from "react";
import { fetchRoom, type RoomApiSnapshot } from "@/features/online/api";

/** Loads a room once (code and member names); `null` while loading, when disabled or on error. */
export function useRoomSnapshot(roomId: string | null): RoomApiSnapshot | null {
  const [snapshot, setSnapshot] = useState<RoomApiSnapshot | null>(null);

  useEffect(() => {
    if (!roomId) {
      return;
    }

    let disposed = false;
    void fetchRoom(roomId)
      .then((room) => {
        if (!disposed) {
          setSnapshot(room);
        }
      })
      .catch(() => undefined);

    return () => {
      disposed = true;
    };
  }, [roomId]);

  return roomId && snapshot?.room.id === roomId ? snapshot : null;
}
