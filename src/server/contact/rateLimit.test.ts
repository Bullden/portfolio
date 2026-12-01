import { describe, expect, it } from "vitest";
import { createRateLimiter } from "./rateLimit";

describe("createRateLimiter", () => {
  it("blocks after the limit and lets through again after the window", () => {
    const isAllowed = createRateLimiter(2, 1000);

    expect(isAllowed("ip", 0)).toBe(true);
    expect(isAllowed("ip", 100)).toBe(true);
    expect(isAllowed("ip", 200)).toBe(false);

    // window is over
    expect(isAllowed("ip", 1001)).toBe(true);
  });

  it("counts every key separately", () => {
    const isAllowed = createRateLimiter(1, 1000);

    expect(isAllowed("a", 0)).toBe(true);
    expect(isAllowed("b", 0)).toBe(true);
    expect(isAllowed("a", 0)).toBe(false);
  });
});
