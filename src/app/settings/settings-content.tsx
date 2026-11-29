"use client";

import { signOut, useSession } from "next-auth/react";
import { useState } from "react";
import { SignInButton } from "@/components/auth/sign-in-button";
import { ScreenLayout } from "@/components/layout/screen-layout";
import { Button } from "@/components/ui/button";
import { Panel } from "@/components/ui/panel";
import { Switch } from "@/components/ui/switch";
import { Toast } from "@/components/ui/toast";
import { useGameStore } from "@/features/game/store/use-game-store";
import { SettingRow } from "@/features/settings/components/setting-row";
import { useDisplaySettings } from "@/features/settings/store/use-display-settings";

export default function SettingsContent() {
  const { data: session } = useSession();
  const soundEnabled = useGameStore((state) => state.soundEnabled);
  const setSoundEnabled = useGameStore((state) => state.setSoundEnabled);
  const { reduceMotion, scorePreview, setReduceMotion, setScorePreview } = useDisplaySettings();
  const [savedCount, setSavedCount] = useState(0);

  /** Applies a change and shows the "Saved" toast. */
  function save<T>(apply: (value: T) => void) {
    return (value: T) => {
      apply(value);
      setSavedCount((count) => count + 1);
    };
  }

  const user = session?.user;

  return (
    <ScreenLayout
      title="Settings"
      showAccount={Boolean(user)}
      contentClassName="md:w-full md:max-w-[680px]"
    >
      <Panel as="ul" framedOnPhone={false} padded={false} className="w-full md:px-8 md:py-1">
        <SettingRow
          title="Sound effects"
          description="Dice, placement and destruction sounds."
          control={
            <Switch label="Sound effects" checked={soundEnabled} onChange={save(setSoundEnabled)} />
          }
        />
        <SettingRow
          title="Reduce motion"
          description="Turns off dice shake and burn animations."
          control={
            <Switch label="Reduce motion" checked={reduceMotion} onChange={save(setReduceMotion)} />
          }
        />
        <SettingRow
          title="Score preview"
          description="Shows the +N preview on the target column."
          control={
            <Switch label="Score preview" checked={scorePreview} onChange={save(setScorePreview)} />
          }
        />
        {user ? (
          <SettingRow
            title={`Signed in as ${user.name ?? user.email ?? "Player"}`}
            description="Google account"
            control={
              <Button size="sm" onClick={() => signOut()}>
                Sign out
              </Button>
            }
          />
        ) : (
          <SettingRow
            title="Not signed in"
            description="Sign in to play online and ranked."
            control={<SignInButton size="sm" />}
          />
        )}
      </Panel>
      <Toast eventKey={savedCount} message="Saved" />
    </ScreenLayout>
  );
}
