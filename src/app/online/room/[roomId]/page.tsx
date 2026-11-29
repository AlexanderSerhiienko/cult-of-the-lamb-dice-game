"use client";

import { useParams } from "next/navigation";
import { SignInNotice } from "@/components/auth/sign-in-notice";
import { ScreenLayout } from "@/components/layout/screen-layout";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Panel } from "@/components/ui/panel";
import { LobbyPlayerRow } from "@/features/online/components/lobby-player-row";
import { RoomCode } from "@/features/online/components/room-code";
import { useRoomLobby } from "@/features/online/hooks/use-room-lobby";

const ROOM_SIZE = 2;

function getLobbyLead(lobby: ReturnType<typeof useRoomLobby>) {
  if (!lobby.room) {
    return "Loading room...";
  }
  if (lobby.isMatchStarting) {
    return "Match is starting. Connecting both players...";
  }
  return lobby.isFull
    ? "Both players are here. The host can start."
    : "Share the code or the invite link.";
}

export default function OnlineRoomLobbyPage() {
  const params = useParams<{ roomId: string }>();
  const lobby = useRoomLobby(params.roomId);

  if (lobby.status !== "authenticated") {
    return (
      <ScreenLayout title="Room lobby" showAccount={false}>
        <SignInNotice message="Sign in first to access online rooms." />
      </ScreenLayout>
    );
  }

  const { room, code, members } = lobby;

  return (
    <ScreenLayout
      title="Room lobby"
      lead={getLobbyLead(lobby)}
      contentClassName="md:w-full md:max-w-[520px] lg:max-w-[880px]"
      actions={
        room ? (
          <>
            <Button variant="primary" onClick={lobby.start} disabled={!lobby.canStart}>
              {lobby.isStarting || lobby.isMatchStarting ? "Starting..." : "Start match"}
            </Button>
            <Button onClick={lobby.leave} disabled={!lobby.canLeave}>
              {lobby.isLeaving ? "Leaving..." : "Leave room"}
            </Button>
          </>
        ) : null
      }
    >
      {room && code ? (
        <div className="grid w-full gap-6 lg:grid-cols-2 lg:gap-10">
          <Panel framedOnPhone={false} className="flex flex-col gap-3 md:gap-5">
            <Eyebrow>Room code</Eyebrow>
            <RoomCode code={code} />
            <div className="grid grid-cols-2 gap-2.5 md:flex md:gap-4">
              <Button size="sm" onClick={lobby.copyCode}>
                {lobby.codeCopyState === "copied" ? "Copied" : "Copy code"}
              </Button>
              <Button size="sm" onClick={lobby.copyLink}>
                {lobby.linkCopyState === "copied" ? "Link copied" : "Copy invite link"}
              </Button>
            </div>
          </Panel>

          <Panel framedOnPhone={false} className="flex flex-col gap-1 md:gap-2">
            <Eyebrow>
              Players · {members.length} / {ROOM_SIZE}
            </Eyebrow>
            <ul>
              {members.map((member) => (
                <LobbyPlayerRow key={member.userId} name={member.label} isYou={member.isYou} />
              ))}
              {members.length < ROOM_SIZE ? <LobbyPlayerRow waiting /> : null}
            </ul>
          </Panel>
        </div>
      ) : null}

      {lobby.codeCopyState === "failed" ? (
        <Banner>Could not copy room code. Please copy it manually.</Banner>
      ) : null}
      {lobby.linkCopyState === "failed" ? (
        <Banner>
          <span className="break-all">
            Could not copy the link. Copy it manually: {lobby.inviteLink}
          </span>
        </Banner>
      ) : null}
      {lobby.error ? <Banner>{lobby.error}</Banner> : null}
    </ScreenLayout>
  );
}
