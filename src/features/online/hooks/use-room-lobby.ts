"use client";

import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { fetchRoom, leaveRoom, startMatch, type RoomApiSnapshot } from "@/features/online/api";
import { buildRoomInviteLink } from "@/features/online/invite-link";
import { useClipboardCopy } from "@/hooks/use-clipboard-copy";

const ROOM_POLL_MS = 2500;

export type LobbyMember = {
  userId: string;
  /** "Alex (host)" for the host. */
  label: string;
  /** Plain name, for the avatar letter. */
  name: string;
  isYou: boolean;
};

function toLobbyMember(
  member: RoomApiSnapshot["members"][number],
  userId: string | null,
): LobbyMember {
  const name = member.name ?? member.email ?? member.userId;
  return {
    userId: member.userId,
    name,
    label: member.role === "HOST" ? `${name} (host)` : name,
    isYou: member.userId === userId,
  };
}

/** Polls the room, starts the match (host) or leaves, copies the code and invite link. */
export function useRoomLobby(roomId: string | undefined) {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [room, setRoom] = useState<RoomApiSnapshot | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isStarting, setIsStarting] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);
  const codeCopy = useClipboardCopy();
  const linkCopy = useClipboardCopy();
  const hasNavigatedToMatchRef = useRef(false);

  useEffect(() => {
    if (typeof roomId !== "string" || status !== "authenticated") {
      return;
    }

    let disposed = false;
    const load = async () => {
      try {
        const snapshot = await fetchRoom(roomId);
        if (!disposed) {
          setRoom(snapshot);
        }
      } catch (loadError) {
        if (!disposed) {
          setError(loadError instanceof Error ? loadError.message : "Failed to load room");
        }
      }
    };

    void load();
    const timer = window.setInterval(() => void load(), ROOM_POLL_MS);

    return () => {
      disposed = true;
      window.clearInterval(timer);
    };
  }, [roomId, status]);

  useEffect(() => {
    if (!room?.currentMatchId || hasNavigatedToMatchRef.current) {
      return;
    }
    hasNavigatedToMatchRef.current = true;
    router.replace(`/online/room/${room.room.id}/play?matchId=${room.currentMatchId}`);
  }, [room?.currentMatchId, room?.room.id, router]);

  const userId = session?.user?.id ?? null;
  const members = useMemo(
    () =>
      room
        ? room.members
            .filter((member) => member.leftAt === null)
            .map((member) => toLobbyMember(member, userId))
        : [],
    [room, userId],
  );
  const isHost = userId !== null && room?.room.hostId === userId;
  const isMatchStarting = Boolean(room?.currentMatchId);
  const isFull = members.length === 2;
  const canStart = Boolean(isHost && isFull && !isStarting && !isLeaving && !isMatchStarting);
  const inviteLink = room ? buildRoomInviteLink(window.location.origin, room.room.code) : "";

  async function start() {
    if (!room || !canStart) {
      return;
    }
    setError(null);
    setIsStarting(true);
    try {
      const result = await startMatch(room.room.id);
      setRoom(result.room);
    } catch (startError) {
      setError(startError instanceof Error ? startError.message : "Failed to start match");
      setIsStarting(false);
    }
  }

  async function leave() {
    if (!room || isLeaving || isMatchStarting) {
      return;
    }
    setError(null);
    setIsLeaving(true);
    try {
      await leaveRoom(room.room.id);
      router.push("/online");
    } catch (leaveError) {
      setError(leaveError instanceof Error ? leaveError.message : "Failed to leave room");
      setIsLeaving(false);
    }
  }

  return {
    status,
    room,
    code: room?.room.code ?? null,
    members,
    isHost,
    isFull,
    isMatchStarting,
    isStarting,
    isLeaving,
    canStart,
    canLeave: !isLeaving && !isStarting && !isMatchStarting,
    error,
    inviteLink,
    codeCopyState: codeCopy.state,
    linkCopyState: linkCopy.state,
    copyCode: () => (room ? codeCopy.copy(room.room.code) : undefined),
    copyLink: () => (room ? linkCopy.copy(inviteLink) : undefined),
    start,
    leave,
  };
}
