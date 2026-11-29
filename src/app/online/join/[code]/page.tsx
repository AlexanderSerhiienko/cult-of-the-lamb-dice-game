"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { signIn, useSession } from "next-auth/react";
import { useEffect, useRef, useState } from "react";
import { PagePanel } from "@/components/layout/page-panel";
import { ActionButton } from "@/components/ui/action-button";
import { joinRoom } from "@/features/online/api";
import { isRoomCode, normalizeRoomCode } from "@/features/online/invite-link";

// Opened from an invite link (/online/join/ABC123): signs the player in if needed, then joins the room and moves
// to its lobby. Already being in the room is fine: joining again just returns it.
export default function JoinRoomByLinkPage() {
  const router = useRouter();
  const params = useParams<{ code: string }>();
  const { status } = useSession();
  const code = normalizeRoomCode(typeof params.code === "string" ? params.code : "");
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

  let body;
  if (!validCode) {
    body = (
      <p className="mt-3 text-sm text-rose-300">
        This invite link is broken. Ask your friend for a new one.
      </p>
    );
  } else if (status === "loading") {
    body = <p className="mt-3 text-sm text-slate-400">Checking your account...</p>;
  } else if (status !== "authenticated") {
    body = (
      <>
        <p className="mt-3 text-sm text-slate-400">Sign in to join room {code}.</p>
        <ActionButton
          className="mt-5"
          onClick={() => signIn("google", { callbackUrl: `/online/join/${code}` })}
          variant="accent"
        >
          Sign in with Google
        </ActionButton>
      </>
    );
  } else if (error) {
    body = (
      <>
        <p className="mt-3 text-sm text-rose-300">
          Could not join room {code}: {error}.
        </p>
        <Link href="/online" className="mt-4 inline-block text-sm text-cyan-300 underline">
          Create or join another room
        </Link>
      </>
    );
  } else {
    body = <p className="mt-3 text-sm text-slate-400">Joining room {code}...</p>;
  }

  return (
    <PagePanel
      maxWidthClassName="max-w-xl"
      panelClassName="rounded-xl border border-slate-800 bg-slate-900/60 p-6 pt-14 sm:pt-16"
      backHref="/"
      backInsetClassName="left-4 top-4 sm:left-6 sm:top-6"
    >
      <h1 className="text-xl font-semibold text-slate-100">Join a room</h1>
      {body}
    </PagePanel>
  );
}
