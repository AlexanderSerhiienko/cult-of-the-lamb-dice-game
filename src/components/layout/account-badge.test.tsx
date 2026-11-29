"use client";

import { screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AccountBadge } from "@/components/layout/account-badge";
import { renderWithProviders } from "@/test/render";

const SIGNED_IN = {
  status: "authenticated" as const,
  data: {
    expires: "2099-01-01T00:00:00.000Z",
    user: { id: "u1", name: "Alex", email: "alex@example.com" },
  },
};

function mockProfileResponse() {
  return vi.spyOn(global, "fetch").mockResolvedValue(
    new Response(
      JSON.stringify({
        profile: {
          userId: "u1",
          mmr: 420,
          rank: "Silver",
          progressPct: 40,
          rankFloorMmr: 300,
          nextRankMmr: 600,
          wins: 10,
          losses: 7,
          draws: 1,
        },
      }),
    ),
  );
}

describe("AccountBadge", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("offers Google sign-in when signed out", () => {
    renderWithProviders(<AccountBadge showRank />, {
      session: { status: "unauthenticated", data: null },
    });

    expect(screen.getByRole("button", { name: "Sign in with Google" })).toBeInTheDocument();
  });

  it("shows the name, rank progress and sign-out when signed in", async () => {
    mockProfileResponse();

    renderWithProviders(<AccountBadge showRank />, { session: SIGNED_IN });

    expect(screen.getByText("Alex")).toBeInTheDocument();
    expect(await screen.findByRole("link", { name: "Ranked profile: Silver" })).toHaveAttribute(
      "href",
      "/ranked",
    );
    expect(screen.getByText("420 / 600")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Sign out" })).toBeInTheDocument();
  });

  it("skips the rank and its request when the rank is hidden", async () => {
    const fetchMock = mockProfileResponse();

    renderWithProviders(<AccountBadge showRank={false} />, { session: SIGNED_IN });

    expect(screen.getByText("Alex")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Ranked profile: Silver" })).not.toBeInTheDocument();
    await waitFor(() => {
      expect(fetchMock).not.toHaveBeenCalled();
    });
  });
});
