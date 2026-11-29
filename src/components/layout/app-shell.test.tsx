"use client";

import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AppShell } from "@/components/layout/app-shell";
import { renderWithProviders } from "@/test/render";

describe("AppShell", () => {
  it.each(["/", "/game/local", "/online", "/ranked", "/leaderboard", "/settings"])(
    "renders the screen without a shell header on %s",
    (pathname) => {
      renderWithProviders(
        <AppShell>
          <div>Screen content</div>
        </AppShell>,
        { pathname },
      );

      expect(screen.getByRole("main")).toHaveTextContent("Screen content");
      expect(screen.queryByRole("link", { name: "Knucklebones" })).not.toBeInTheDocument();
      expect(screen.queryByRole("button", { name: "Sign in with Google" })).not.toBeInTheDocument();
    },
  );
});
