import { test, expect } from "@playwright/test";

test("settings page is reachable and exposes the preferences", async ({ page }) => {
  await page.goto("/settings");

  await expect(page.getByRole("heading", { name: "Settings" })).toBeVisible();
  const sound = page.getByRole("switch", { name: "Sound effects" });
  await expect(sound).toBeVisible();
  await expect(page.getByRole("switch", { name: "Reduce motion" })).toBeVisible();
  await expect(page.getByRole("switch", { name: "Score preview" })).toBeVisible();

  const wasOn = (await sound.getAttribute("aria-checked")) === "true";
  await sound.click();
  await expect(sound).toHaveAttribute("aria-checked", String(!wasOn));
});
