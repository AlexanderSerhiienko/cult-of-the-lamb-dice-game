"use client";

import { signIn, useSession } from "next-auth/react";
import { AccountBadge } from "@/components/layout/account-badge";
import { Button } from "@/components/ui/button";
import { GoogleMark } from "@/components/ui/icons";
import { ActiveMatchBanner } from "@/features/home/components/active-match-banner";
import { HomeHero } from "@/features/home/components/home-hero";
import { MenuEntry } from "@/features/home/components/menu-entry";

const MENU_ENTRIES = [
  { title: "Play vs Bot", description: "Easy, Medium or Hard.", href: "/bot" },
  { title: "Local PvP", description: "Two players on one device.", href: "/game/local" },
  {
    title: "Private PvP",
    description: "Invite a friend to an online room.",
    href: "/online",
    needsSignIn: true,
  },
  {
    title: "Ranked 1v1",
    description: "Queue into a timed duel and climb by MMR.",
    href: "/ranked",
    needsSignIn: true,
  },
  { title: "Leaderboard", description: "Best players by mode.", href: "/leaderboard" },
  { title: "Settings", description: "Sound and display.", href: "/settings" },
] as const;

/*
 * Phone: account (or nothing), active match, hero, menu list, then "Sign in" at the bottom.
 * Desktop: account in the top-right corner, hero on the left, banner and menu cards on the right.
 */
export default function Home() {
  const { status } = useSession();
  const isSignedIn = status === "authenticated";

  return (
    <div className="flex flex-1 flex-col gap-3.5 md:grid md:grid-cols-[auto_auto] md:grid-rows-[80px_1fr] md:content-stretch md:items-center md:justify-center md:gap-x-[70px] md:gap-y-0">
      <div
        className={
          isSignedIn
            ? "order-first flex items-center md:order-none md:col-span-2 md:justify-self-end md:px-5"
            : "hidden md:col-span-2 md:flex md:justify-self-end md:px-5"
        }
      >
        <AccountBadge showRank />
      </div>

      <div className="flex flex-1 flex-col justify-center md:flex-none">
        <HomeHero />
      </div>

      <div className="contents md:flex md:flex-col md:gap-[26px]">
        <div className="order-first empty:hidden md:order-none">
          <ActiveMatchBanner />
        </div>
        <nav
          aria-label="Game modes"
          className="flex flex-col gap-2 md:grid md:grid-cols-2 md:gap-7"
        >
          {MENU_ENTRIES.map((entry) => (
            <MenuEntry
              key={entry.href}
              title={entry.title}
              description={entry.description}
              href={entry.href}
              needsSignIn={"needsSignIn" in entry && entry.needsSignIn && !isSignedIn}
            />
          ))}
        </nav>
      </div>

      {status === "unauthenticated" ? (
        <div className="pt-1 md:hidden">
          <Button fullWidth icon={<GoogleMark />} onClick={() => signIn("google")}>
            Sign in with Google
          </Button>
        </div>
      ) : null}
    </div>
  );
}
