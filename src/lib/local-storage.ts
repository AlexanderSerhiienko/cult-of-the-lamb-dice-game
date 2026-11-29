/** `localStorage` when it is usable (browser, not blocked), otherwise null. */
export function getLocalStorage(): Storage | null {
  if (
    typeof window === "undefined" ||
    typeof window.localStorage === "undefined" ||
    typeof window.localStorage.getItem !== "function" ||
    typeof window.localStorage.setItem !== "function"
  ) {
    return null;
  }
  return window.localStorage;
}

export function readStoredBoolean(key: string, fallback: boolean): boolean {
  const raw = getLocalStorage()?.getItem(key) ?? null;
  return raw === null ? fallback : raw !== "false";
}

export function writeStoredBoolean(key: string, value: boolean): void {
  getLocalStorage()?.setItem(key, String(value));
}
