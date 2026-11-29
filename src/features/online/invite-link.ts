const ROOM_CODE_PATTERN = /^[A-Z0-9]{6}$/;

export function normalizeRoomCode(code: string): string {
  return code.trim().toUpperCase();
}

export function isRoomCode(code: string): boolean {
  return ROOM_CODE_PATTERN.test(code);
}

/** The link a host shares: opening it signs the friend in (if needed) and joins the room. */
export function buildRoomInviteLink(origin: string, code: string): string {
  return `${origin.replace(/\/$/, "")}/online/join/${encodeURIComponent(normalizeRoomCode(code))}`;
}
