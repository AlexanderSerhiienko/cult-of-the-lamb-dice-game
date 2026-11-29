import { expect, test, type Page } from "@playwright/test";

async function signInWithTestAuth(page: Page, next: string, email: string, name: string) {
  await page.goto(`/test-auth?next=${encodeURIComponent(next)}`);
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Name").fill(name);
  await page.getByRole("button", { name: "Sign in with test auth" }).click();
}

test.describe("room invite link", () => {
  test.skip(!process.env.DATABASE_URL, "requires DATABASE_URL for auth-backed online flow");

  test("a signed-out friend opens the invite link, signs in and lands in the host's room", async ({
    browser,
  }) => {
    const hostContext = await browser.newContext();
    const friendContext = await browser.newContext();
    const host = await hostContext.newPage();
    const friend = await friendContext.newPage();

    await signInWithTestAuth(host, "/online", "invite-host@example.com", "Invite Host");
    await host.getByRole("button", { name: "Create room" }).click();
    await expect(host).toHaveURL(/\/online\/room\/[^/]+$/);
    const roomUrl = host.url();
    const codeLabel = await host
      .getByRole("img", { name: /^Room code / })
      .getAttribute("aria-label");
    const code = codeLabel!.replace("Room code", "").replaceAll(" ", "");
    await expect(host.getByRole("button", { name: "Copy invite link" })).toBeVisible();

    const invitePath = `/online/join/${code}`;
    await friend.goto(invitePath);
    await expect(friend.getByText(`Sign in to join room ${code}.`)).toBeVisible();

    await signInWithTestAuth(friend, invitePath, "invite-friend@example.com", "Invite Friend");
    await expect(friend).toHaveURL(roomUrl);
    await expect(
      friend.getByRole("listitem").filter({ hasText: "Invite Host (host)" }),
    ).toBeVisible();
    await expect(friend.getByRole("listitem").filter({ hasText: "Invite Friend" })).toBeVisible();

    // The host's lobby polls the room and sees the friend arrive.
    await expect(host.getByRole("listitem").filter({ hasText: "Invite Friend" })).toBeVisible({
      timeout: 10_000,
    });
    await expect(host.getByRole("button", { name: "Start match" })).toBeEnabled();

    await hostContext.close();
    await friendContext.close();
  });

  test("a broken invite link says so", async ({ page }) => {
    await page.goto("/online/join/bad");
    await expect(
      page.getByText("This invite link is broken. Ask your friend for a new one."),
    ).toBeVisible();
  });
});
