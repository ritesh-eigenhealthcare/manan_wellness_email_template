import { describe, expect, it } from "vitest";
import { resolveImageUrl } from "./resolve-image-url";

describe("resolveImageUrl", () => {
  it("prefers an explicit public https URL", () => {
    expect(resolveImageUrl("idb:1", "https://cdn.test/a.png", "")).toEqual({
      url: "https://cdn.test/a.png",
      public: true,
    });
  });
  it("keeps https sources", () => {
    expect(resolveImageUrl("https://x.test/a.png", undefined, "").public).toBe(true);
  });
  it("prefixes local assets with the base URL", () => {
    expect(resolveImageUrl("/images/a.png", undefined, "https://cdn.test/").url).toBe("https://cdn.test/a.png");
    expect(resolveImageUrl("/images/icons/mic.png", undefined, "https://site.test/template").url).toBe(
      "https://site.test/template/icons/mic.png",
    );
    expect(resolveImageUrl("/other/a.png", undefined, "https://cdn.test").url).toBe("https://cdn.test/other/a.png");
  });
  it("flags local assets without a base URL and uploads without a public URL", () => {
    expect(resolveImageUrl("/images/a.png", undefined, "").public).toBe(false);
    expect(resolveImageUrl("idb:1", undefined, "https://cdn.test").public).toBe(false);
    expect(resolveImageUrl("/images/a.png", undefined, "http://insecure.test").public).toBe(false);
  });
});
