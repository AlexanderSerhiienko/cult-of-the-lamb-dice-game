"use client";

import { screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import SettingsContent from "@/app/settings/settings-content";
import { BOT_DIFFICULTY } from "@/features/game/core/types";
import { useDisplaySettings } from "@/features/settings/store/use-display-settings";
import { renderWithProviders } from "@/test/render";

const STORE_OPTIONS = {
  initialState: { botDifficulty: BOT_DIFFICULTY.MEDIUM, soundEnabled: true },
};

describe("SettingsContent", () => {
  beforeEach(() => {
    useDisplaySettings.setState({ reduceMotion: false, scorePreview: true });
    vi.spyOn(window, "requestAnimationFrame").mockImplementation(
      (callback: FrameRequestCallback) => {
        callback(0);
        return 1;
      },
    );
  });

  it("renders the current settings and the menu link", () => {
    renderWithProviders(<SettingsContent />, {
      pathname: "/settings",
      storeOptions: STORE_OPTIONS,
    });

    expect(screen.getByRole("heading", { name: "Settings" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Menu" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("switch", { name: "Sound effects" })).toBeChecked();
    expect(screen.getByRole("switch", { name: "Reduce motion" })).not.toBeChecked();
    expect(screen.getByRole("switch", { name: "Score preview" })).toBeChecked();
  });

  it("toggles sound and shows the saved toast", async () => {
    const { user, store } = renderWithProviders(<SettingsContent />, {
      pathname: "/settings",
      storeOptions: STORE_OPTIONS,
    });

    await user.click(screen.getByRole("switch", { name: "Sound effects" }));

    expect(store.getState().soundEnabled).toBe(false);
    expect(screen.getByRole("switch", { name: "Sound effects" })).not.toBeChecked();
    expect(await screen.findByText("Saved")).toBeInTheDocument();
  });

  it("saves the display settings", async () => {
    const { user } = renderWithProviders(<SettingsContent />, {
      pathname: "/settings",
      storeOptions: STORE_OPTIONS,
    });

    await user.click(screen.getByRole("switch", { name: "Reduce motion" }));
    await user.click(screen.getByRole("switch", { name: "Score preview" }));

    expect(useDisplaySettings.getState()).toMatchObject({
      reduceMotion: true,
      scorePreview: false,
    });
    expect(window.localStorage.getItem("knucklebones.reduceMotion")).toBe("true");
    expect(window.localStorage.getItem("knucklebones.scorePreview")).toBe("false");
  });

  it("shows the account with sign-out when signed in", () => {
    renderWithProviders(<SettingsContent />, {
      pathname: "/settings",
      storeOptions: STORE_OPTIONS,
      session: {
        status: "authenticated",
        data: {
          expires: "2099-01-01T00:00:00.000Z",
          user: { id: "u1", name: "Wren", email: "wren@example.com" },
        },
      },
    });

    const list = screen.getByRole("list");
    expect(within(list).getByText("Signed in as Wren")).toBeInTheDocument();
    expect(within(list).getByRole("button", { name: "Sign out" })).toBeInTheDocument();
  });
});
