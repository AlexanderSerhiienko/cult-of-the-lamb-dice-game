type TimeoutNotice = { userId: string; strikeCount: number; strikeLimit: number };

/** "Move auto-placed after timeout · 1/3 strikes", from your side or the opponent's. */
export function getTimeoutMessage(notice: TimeoutNotice | null, userId: string | null) {
  if (!notice) {
    return null;
  }
  const what =
    notice.userId === userId
      ? "Move auto-placed after timeout"
      : "Opponent timed out. Auto-move applied";
  return `${what} · ${notice.strikeCount}/${notice.strikeLimit} strikes`;
}
