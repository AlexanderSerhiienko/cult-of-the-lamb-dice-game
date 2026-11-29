"use client";

import { useSession } from "next-auth/react";
import { useId, useState } from "react";
import { ScreenLayout } from "@/components/layout/screen-layout";
import { Banner } from "@/components/ui/banner";
import { Panel } from "@/components/ui/panel";
import { getTabId, Tabs } from "@/components/ui/tabs";
import { LeaderboardEmpty } from "@/features/leaderboard/components/leaderboard-empty";
import { LeaderboardTable } from "@/features/leaderboard/components/leaderboard-table";
import { useLeaderboard, type LeaderboardMode } from "@/features/leaderboard/hooks/use-leaderboard";

const MODES: ReadonlyArray<{
  value: LeaderboardMode;
  label: string;
  empty: { message: string; action: { label: string; href: string } };
}> = [
  {
    value: "bot",
    label: "Bot",
    empty: {
      message: "Play a bot match to appear here.",
      action: { label: "Play vs Bot", href: "/bot" },
    },
  },
  {
    value: "online",
    label: "Online",
    empty: {
      message: "Play an online match to appear here.",
      action: { label: "Private PvP", href: "/online" },
    },
  },
  {
    value: "local",
    label: "Local",
    empty: {
      message: "Play a local match to appear here.",
      action: { label: "Play Local PvP", href: "/game/local" },
    },
  },
];

export default function LeaderboardPage() {
  const { data: session } = useSession();
  const [mode, setMode] = useState<LeaderboardMode>("bot");
  const { loading, entries, error } = useLeaderboard(mode);
  const panelId = useId();
  const current = MODES.find((item) => item.value === mode) ?? MODES[0];

  let content;
  if (loading) {
    content = <p className="py-12 text-center text-[17px] text-bone-2 italic">Loading...</p>;
  } else if (error) {
    content = (
      <div className="py-6 md:p-6">
        <Banner>{error}</Banner>
      </div>
    );
  } else if (entries.length === 0) {
    content = <LeaderboardEmpty message={current.empty.message} action={current.empty.action} />;
  } else {
    content = <LeaderboardTable entries={entries} currentUserId={session?.user?.id ?? null} />;
  }

  return (
    <ScreenLayout
      title="Leaderboard"
      showTree={false}
      contentClassName="md:w-full md:max-w-[1000px]"
    >
      {/* Desktop: one framed block with the tabs in its header. Phone: tabs over a plain list. */}
      <Panel as="section" framedOnPhone={false} padded={false} className="w-full">
        <Tabs label="Game mode" tabs={MODES} value={mode} onChange={setMode} panelId={panelId} />
        <div id={panelId} role="tabpanel" aria-labelledby={getTabId(panelId, mode)}>
          {content}
        </div>
      </Panel>
    </ScreenLayout>
  );
}
