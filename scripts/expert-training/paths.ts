import { mkdirSync } from "node:fs";
import { join } from "node:path";

/** Where weights, fixtures and logs are written. Not tracked by git. */
export const OUT_DIR = process.env.EXPERT_OUT ?? ".expert-training";

export function outPath(name: string): string {
  mkdirSync(OUT_DIR, { recursive: true });
  return join(OUT_DIR, name);
}
