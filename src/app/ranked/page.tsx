"use client";

import { Suspense } from "react";
import { SignInNotice } from "@/components/auth/sign-in-notice";
import { ScreenLayout } from "@/components/layout/screen-layout";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { Panel } from "@/components/ui/panel";
import { QueueSearch } from "@/features/ranked/components/queue-search";
import { RankCard } from "@/features/ranked/components/rank-card";
import { RankLadder } from "@/features/ranked/components/rank-ladder";
import { useRankedPage } from "@/features/ranked/hooks/use-ranked-page";
import { cx } from "@/lib/cx";

const TITLE = "Ranked 1v1";
const LEAD = "Queue into a timed duel and climb by MMR.";

/*
 * Desktop: the rank (or search) panel with its button, and the ladder panel beside it.
 * Phone: no panels; the left panel's box is dropped (`contents`) so its button can sit
 * at the bottom of the screen, under the ladder (`order`).
 */
function RankedPageContent() {
  const ranked = useRankedPage();
  const { profile, isSearching } = ranked;

  if (ranked.status !== "authenticated") {
    return (
      <ScreenLayout title={TITLE} showAccount={false}>
        <SignInNotice message="Sign in first to search for ranked matches." />
      </ScreenLayout>
    );
  }

  if (ranked.isLoading || !profile) {
    return (
      <ScreenLayout title={TITLE} lead="Loading ranked queue..." accountShowsRank={false}>
        {ranked.error ? <Banner>{ranked.error}</Banner> : null}
      </ScreenLayout>
    );
  }

  return (
    <ScreenLayout
      title={TITLE}
      lead={LEAD}
      hideBack={isSearching}
      accountShowsRank={false}
      contentClassName="flex-1 md:flex-none"
    >
      <div className="flex flex-1 flex-col gap-6 lg:grid lg:grid-cols-[460px_400px] lg:gap-10">
        <Panel
          framedOnPhone={false}
          className="contents md:flex md:min-h-[400px] md:flex-col md:gap-6"
        >
          <div
            className={cx("order-1 flex flex-col md:order-none md:flex-1", isSearching && "flex-1")}
          >
            {isSearching ? (
              <QueueSearch elapsedSeconds={ranked.searchSeconds} />
            ) : (
              <RankCard profile={profile} />
            )}
          </div>
          <div className="order-3 mt-auto flex flex-col md:order-none">
            {isSearching ? (
              <Button onClick={ranked.handleCancel} disabled={ranked.isCancelling} fullWidth>
                {ranked.isCancelling ? "Cancelling..." : "Cancel search"}
              </Button>
            ) : (
              <Button variant="primary" onClick={ranked.handleFindMatch} fullWidth>
                Find match
              </Button>
            )}
          </div>
        </Panel>

        <Panel
          framedOnPhone={false}
          className={isSearching ? "order-2 hidden md:block" : "order-2"}
        >
          <RankLadder currentRank={profile.rank} />
        </Panel>

        {ranked.error ? (
          <div className="order-3 lg:col-span-2">
            <Banner>{ranked.error}</Banner>
          </div>
        ) : null}
      </div>
    </ScreenLayout>
  );
}

export default function RankedPage() {
  return (
    <Suspense fallback={<ScreenLayout title={TITLE} lead="Loading ranked queue..." />}>
      <RankedPageContent />
    </Suspense>
  );
}
