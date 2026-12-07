import { createHash, timingSafeEqual } from "node:crypto";

// Hash both sides first: timingSafeEqual throws on a length mismatch, and raw length leaks via timing.
export function passwordMatches(input: string, expected: string): boolean {
  const a = createHash("sha256").update(input, "utf8").digest();
  const b = createHash("sha256").update(expected, "utf8").digest();
  return timingSafeEqual(a, b);
}
