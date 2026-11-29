import { test, expect } from "@playwright/test";

test("online entry page asks unauthenticated users to sign in", async ({ page }) => {
  await page.goto("/online");

  await expect(page.getByRole("heading", { name: "Private PvP" })).toBeVisible();
  await expect(page.getByText("Online rooms need an account.")).toBeVisible();
  await expect(page.getByRole("button", { name: "Create room" })).toBeDisabled();
});
