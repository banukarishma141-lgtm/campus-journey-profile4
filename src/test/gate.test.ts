import { describe, expect, it } from "vitest";

import { passwordMatches } from "@/lib/gate.server";

describe("site password", () => {
  it("opens only for the exact password", () => {
    expect(passwordMatches("open-sesame-42", "open-sesame-42")).toBe(true);
    expect(passwordMatches("open-sesame-4", "open-sesame-42")).toBe(false);
    expect(passwordMatches("Open-Sesame-42", "open-sesame-42")).toBe(false);
    expect(passwordMatches("", "open-sesame-42")).toBe(false);
  });
});
