import { test, expect } from "@playwright/test";

test("home page exposes the main menu", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: "Knucklebones" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Play vs Bot" })).toHaveAttribute("href", "/bot");
  await expect(page.getByRole("link", { name: "Local PvP" })).toHaveAttribute(
    "href",
    "/game/local",
  );
  await expect(page.getByRole("link", { name: "Leaderboard" })).toHaveAttribute(
    "href",
    "/leaderboard",
  );
});

test("playing the bot goes through the difficulty screen", async ({ page }) => {
  await page.goto("/bot");

  await page.getByText("Hard", { exact: true }).click();
  await page.getByRole("link", { name: "Start game" }).click();

  await expect(page).toHaveURL(/\/game\/bot$/);
  await expect(page.getByText("vs Bot")).toBeVisible();
});
