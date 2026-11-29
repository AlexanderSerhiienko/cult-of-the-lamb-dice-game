"use client";

import Link from "next/link";
import { signIn, signOut, useSession } from "next-auth/react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { GoogleMark } from "@/components/ui/icons";
import { ProgressBar } from "@/components/ui/progress-bar";
import { RankBadge } from "@/features/ranked/components/rank-badge";
import { useRankedProfile } from "@/features/ranked/hooks/use-ranked-profile";

type AccountBadgeProps = {
  /** Show rank and MMR progress under the name (hidden during ranked play to keep the bar quiet). */
  showRank: boolean;
};

/** Signed out: a "Sign in with Google" button. Signed in: avatar, name, rank progress and "Sign out". */
export function AccountBadge({ showRank }: AccountBadgeProps) {
  const { data: session, status } = useSession();
  const profile = useRankedProfile(status === "authenticated" && showRank);

  if (status === "loading") {
    return <span aria-busy className="h-10 w-40" />;
  }

  if (!session?.user) {
    return (
      <Button size="sm" icon={<GoogleMark />} onClick={() => signIn("google")}>
        Sign in with Google
      </Button>
    );
  }

  const displayName = session.user.name ?? session.user.email ?? "Player";

  return (
    <div className="flex min-w-0 items-center gap-3.5">
      <Avatar name={displayName} filled />
      <div className="flex min-w-0 flex-col gap-1">
        <span className="max-w-40 truncate font-disp text-[22px] leading-none">{displayName}</span>
        {profile ? (
          <Link
            href="/ranked"
            aria-label={`Ranked profile: ${profile.rank}`}
            className="flex items-center gap-2 text-[13px] leading-none text-bone-2 hover:text-bone"
          >
            <RankBadge rank={profile.rank} size="sm" />
            <ProgressBar percent={profile.progressPct} label="Progress to the next rank" />
            <span className="whitespace-nowrap">
              {profile.mmr}
              {profile.nextRankMmr !== null ? ` / ${profile.nextRankMmr}` : " MMR"}
            </span>
          </Link>
        ) : null}
      </div>
      <Button size="sm" onClick={() => signOut()}>
        Sign out
      </Button>
    </div>
  );
}
