"use client";

import { screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import JoinRoomByLinkPage from "@/app/online/join/[code]/page";
import { buildRoomInviteLink } from "@/features/online/invite-link";
import { mockSessionControls } from "@/test/mock-session";
import { renderWithProviders } from "@/test/render";

const mockJoinRoom = vi.fn();

vi.mock("@/features/online/api", () => ({
  joinRoom: (code: string) => mockJoinRoom(code),
}));

const signedIn = {
  status: "authenticated" as const,
  data: {
    expires: "2099-01-01T00:00:00.000Z",
    user: { id: "u2", name: "Friend", email: "friend@example.com" },
  },
};

describe("buildRoomInviteLink", () => {
  it("builds the join link from the origin and an upper-cased code", () => {
    expect(buildRoomInviteLink("https://example.com/", " abc123 ")).toBe(
      "https://example.com/online/join/ABC123",
    );
  });
});

describe("JoinRoomByLinkPage", () => {
  it("asks a signed-out player to sign in and comes back to the same link", async () => {
    const signIn = vi.spyOn(mockSessionControls, "signIn");
    const { user } = renderWithProviders(<JoinRoomByLinkPage />, {
      pathname: "/online/join/abc123",
      params: { code: "abc123" },
      session: { status: "unauthenticated", data: null },
    });

    expect(screen.getByText("Sign in to join room ABC123.")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Sign in with Google" }));

    expect(signIn).toHaveBeenCalledWith("google", { callbackUrl: "/online/join/ABC123" });
    expect(mockJoinRoom).not.toHaveBeenCalled();
  });

  it("joins the room once and opens its lobby", async () => {
    const replace = vi.fn();
    mockJoinRoom.mockResolvedValue({ room: { id: "room-7" } });

    renderWithProviders(<JoinRoomByLinkPage />, {
      pathname: "/online/join/ABC123",
      params: { code: "ABC123" },
      router: { replace },
      session: signedIn,
    });

    await waitFor(() => {
      expect(replace).toHaveBeenCalledWith("/online/room/room-7");
    });
    expect(mockJoinRoom).toHaveBeenCalledTimes(1);
    expect(mockJoinRoom).toHaveBeenCalledWith("ABC123");
  });

  it("explains why joining failed", async () => {
    mockJoinRoom.mockRejectedValue(new Error("Room is full"));

    renderWithProviders(<JoinRoomByLinkPage />, {
      pathname: "/online/join/ABC123",
      params: { code: "ABC123" },
      session: signedIn,
    });

    expect(
      await screen.findByText("Could not join room ABC123: Room is full."),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Create or join another room" })).toHaveAttribute(
      "href",
      "/online",
    );
  });

  it("rejects a malformed code without calling the server", () => {
    mockJoinRoom.mockClear();
    renderWithProviders(<JoinRoomByLinkPage />, {
      pathname: "/online/join/nope",
      params: { code: "nope" },
      session: signedIn,
    });

    expect(
      screen.getByText("This invite link is broken. Ask your friend for a new one."),
    ).toBeInTheDocument();
    expect(mockJoinRoom).not.toHaveBeenCalled();
  });
});
