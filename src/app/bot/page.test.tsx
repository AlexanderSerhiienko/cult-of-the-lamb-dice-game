import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import BotDifficultyPage from "@/app/bot/page";
import { BOT_DIFFICULTY } from "@/features/game/core/types";
import { renderWithProviders } from "@/test/render";

describe("Bot difficulty page", () => {
  it("picks a difficulty and starts the game", async () => {
    const { user, store } = renderWithProviders(<BotDifficultyPage />, {
      pathname: "/bot",
      session: { status: "unauthenticated", data: null },
    });

    expect(screen.getByRole("heading", { name: "Play vs Bot" })).toBeInTheDocument();
    await user.click(screen.getByRole("radio", { name: /Hard/ }));

    expect(store.getState().botDifficulty).toBe(BOT_DIFFICULTY.HARD);
    expect(screen.getByRole("radio", { name: /Hard/ })).toBeChecked();
    expect(screen.getByRole("link", { name: "Start game" })).toHaveAttribute("href", "/game/bot");
  });
});
