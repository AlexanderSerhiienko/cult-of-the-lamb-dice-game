"use client";

import { useSession } from "next-auth/react";
import { SignInNotice } from "@/components/auth/sign-in-notice";
import { ScreenLayout } from "@/components/layout/screen-layout";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { Panel } from "@/components/ui/panel";
import { SectionTitle } from "@/components/ui/section-title";
import { RoomCodeInput, ROOM_CODE_LENGTH } from "@/features/online/components/room-code";
import { useOnlineEntry } from "@/features/online/hooks/use-online-entry";

function getJoinHint(code: string) {
  const missing = ROOM_CODE_LENGTH - code.length;
  if (missing === ROOM_CODE_LENGTH) {
    return "Enter the 6-character room code.";
  }
  return missing > 0
    ? `${missing} more ${missing === 1 ? "character" : "characters"}.`
    : "Ready to join.";
}

const PANEL_CLASS = "flex flex-col gap-3 md:gap-5";
/* Keeps the two panels' buttons on one line on desktop, under content of different heights. */
const PANEL_ACTION_CLASS = "md:mt-auto";

export default function OnlineEntryPage() {
  const { status } = useSession();
  const entry = useOnlineEntry();
  const signedIn = status === "authenticated";
  const locked = !signedIn || entry.busy;

  return (
    <ScreenLayout
      title="Private PvP"
      lead={signedIn ? "Play a friend in an online room." : undefined}
      showAccount={signedIn}
      contentClassName="md:w-full md:max-w-[560px] lg:max-w-[880px]"
    >
      {!signedIn ? <SignInNotice message="Online rooms need an account." /> : null}

      <div className="grid w-full gap-3.5 lg:grid-cols-2 lg:gap-10">
        <Panel disabled={!signedIn} className={PANEL_CLASS}>
          <div className="flex flex-col gap-1.5 md:gap-3">
            <SectionTitle>Create room</SectionTitle>
            <p className="text-[15px] leading-snug text-bone-2 italic md:text-[17px]">
              Get a 6-character code and invite a friend.
            </p>
          </div>
          <div className={PANEL_ACTION_CLASS}>
            <Button
              variant="primary"
              fullWidth
              onClick={entry.create}
              disabled={locked}
              className="md:w-auto"
            >
              Create room
            </Button>
          </div>
        </Panel>

        <Panel disabled={!signedIn} className={PANEL_CLASS}>
          <SectionTitle>Join by code</SectionTitle>
          <div className="flex flex-col gap-3">
            <RoomCodeInput
              value={entry.joinCode}
              onChange={entry.setJoinCode}
              onSubmit={entry.join}
              disabled={!signedIn}
            />
            <p className="hidden text-[15px] text-bone-2 md:block">{getJoinHint(entry.joinCode)}</p>
          </div>
          <div className={PANEL_ACTION_CLASS}>
            <Button fullWidth onClick={entry.join} disabled={!entry.canJoin} className="md:w-auto">
              Join room
            </Button>
          </div>
        </Panel>
      </div>

      {entry.error ? <Banner>{entry.error}</Banner> : null}
    </ScreenLayout>
  );
}
