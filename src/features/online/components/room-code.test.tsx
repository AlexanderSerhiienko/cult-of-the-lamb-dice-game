import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { RoomCode, RoomCodeInput } from "@/features/online/components/room-code";

function ControlledInput({ onSubmit }: { onSubmit: () => void }) {
  const [value, setValue] = useState("");
  return <RoomCodeInput value={value} onChange={setValue} onSubmit={onSubmit} />;
}

describe("RoomCode", () => {
  it("spells the code for screen readers", () => {
    render(<RoomCode code="K7QXP2" />);
    expect(screen.getByRole("img", { name: "Room code K 7 Q X P 2" })).toBeInTheDocument();
  });
});

describe("RoomCodeInput", () => {
  it("keeps letters and digits only, upper-cased and capped at six", async () => {
    const user = userEvent.setup();
    render(<ControlledInput onSubmit={vi.fn()} />);
    const input = screen.getByRole("textbox", { name: "Room code" });

    await user.type(input, "k7-q x p2zz");

    expect(input).toHaveValue("K7QXP2");
  });

  it("submits on Enter", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<ControlledInput onSubmit={onSubmit} />);

    await user.type(screen.getByRole("textbox", { name: "Room code" }), "ABC123{Enter}");

    expect(onSubmit).toHaveBeenCalledTimes(1);
  });
});
