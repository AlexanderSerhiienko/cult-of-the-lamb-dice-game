"use client";

import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useEffect, useRef, useState } from "react";
import { joinRoom } from "@/features/online/api";
import { isRoomCode, normalizeRoomCode } from "@/features/online/invite-link";

export type InviteJoinState = "broken" | "checking" | "signed-out" | "error" | "joining";

/*
 * Opened from an invite link (/online/join/ABC123): once signed in, joins the room and moves to its lobby.
 * Already being in the room is fine: joining again just returns it.
 */
export function useInviteJoin(rawCode: string) {
  const router = useRouter();
  const { status } = useSession();
  const code = normalizeRoomCode(rawCode);
  const validCode = isRoomCode(code);
  const [error, setError] = useState<string | null>(null);
  const attemptedRef = useRef(false);

  useEffect(() => {
    if (status !== "authenticated" || !validCode || attemptedRef.current) {
      return;
    }
    attemptedRef.current = true;

    void joinRoom(code)
      .then((room) => {
        router.replace(`/online/room/${room.room.id}`);
      })
      .catch((joinError: unknown) => {
        setError(joinError instanceof Error ? joinError.message : "Failed to join room");
      });
  }, [code, router, status, validCode]);

  let state: InviteJoinState;
  if (!validCode) {
    state = "broken";
  } else if (status === "loading") {
    state = "checking";
  } else if (status !== "authenticated") {
    state = "signed-out";
  } else if (error) {
    state = "error";
  } else {
    state = "joining";
  }

  return { code, state, error };
}
