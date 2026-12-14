import { describe, expect, it } from "vitest";
import { contrastRatio } from "./contrast";

describe("contrastRatio", () => {
  it("matches the Figma kit: white on Green Normal is about 3.06", () => {
    expect(contrastRatio("#FFFFFF", "#34A853")!).toBeCloseTo(3.06, 1);
  });
  it("Green Dark with white text passes AA", () => {
    expect(contrastRatio("#FFFFFF", "#277E3E")!).toBeGreaterThan(4.5);
  });
  it("returns null for invalid colours", () => {
    expect(contrastRatio("nope", "#fff")).toBeNull();
  });
});
