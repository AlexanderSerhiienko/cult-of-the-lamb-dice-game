"use client";

import { useParams } from "next/navigation";
import { SignInButton } from "@/components/auth/sign-in-button";
import { ScreenLayout } from "@/components/layout/screen-layout";
import { Button } from "@/components/ui/button";
import { InviteStatus } from "@/features/online/components/invite-status";
import { useInviteJoin } from "@/features/online/hooks/use-invite-join";

export default function JoinRoomByLinkPage() {
  const params = useParams<{ code: string }>();
  const { code, state, error } = useInviteJoin(typeof params.code === "string" ? params.code : "");

  return (
    <ScreenLayout title="Join a room" backHref={null} showAccount={state !== "signed-out"}>
      <InviteBody code={code} state={state} error={error} />
    </ScreenLayout>
  );
}

function InviteBody({ code, state, error }: ReturnType<typeof useInviteJoin>) {
  switch (state) {
    case "broken":
      return (
        <InviteStatus
          art="problem"
          title="Broken link"
          message="This invite link is broken. Ask your friend for a new one."
          action={
            <Button variant="primary" href="/" fullWidth>
              Main menu
            </Button>
          }
        />
      );
    case "checking":
      return (
        <InviteStatus art="invite" title="You are invited" message="Checking your account..." />
      );
    case "signed-out":
      return (
        <InviteStatus
          art="invite"
          title="You are invited"
          message={`Sign in to join room ${code}.`}
          action={<SignInButton variant="primary" fullWidth callbackUrl={`/online/join/${code}`} />}
        />
      );
    case "error":
      return (
        <InviteStatus
          art="problem"
          title="Room unavailable"
          message={`Could not join room ${code}: ${error}.`}
          action={
            <Button variant="primary" href="/online" fullWidth>
              Create or join another room
            </Button>
          }
        />
      );
    case "joining":
      return <InviteStatus art="joining" title="Joining room..." message={`Room ${code}`} />;
  }
}
