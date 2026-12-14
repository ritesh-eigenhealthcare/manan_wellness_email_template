import { describe, expect, it } from "vitest";
import { createDoctorInvitation } from "@/lib/template/doctor-invitation";
import { renderEmail } from "./render-email";

const t = createDoctorInvitation();

describe("renderEmail (export)", () => {
  const html = renderEmail(t, { mode: "export" });

  it("is a full document with table layout and no editor attributes", () => {
    expect(html.startsWith("<!DOCTYPE html>")).toBe(true);
    expect(html).toContain('role="presentation"');
    expect(html).not.toMatch(/data-block-id|data-section-id|data-editable|contenteditable|data-selected/);
  });
  it("uses no flex, grid or css variables", () => {
    expect(html).not.toMatch(/display:\s*(flex|grid)|var\(--/);
  });
  it("contains the headline and the confidentiality line", () => {
    expect(html).toContain("Join Manan Wellness and care for patients online");
    expect(html).toContain("Patient information on Manan is kept confidential.");
  });
  it("emits bulletproof buttons with an Outlook VML fallback", () => {
    expect(html).toContain("<v:roundrect");
    expect(html).toContain("border-radius:999px");
    expect(html).toContain('bgcolor="#277E3E"');
  });
  it("renders the hidden preheader", () => {
    expect(html).toContain("mso-hide:all");
  });
  it("stacks columns on mobile", () => {
    expect(html).toContain("@media only screen and (max-width:480px)");
    expect(html).toContain('class="stack');
  });
  it("leaves local images unresolved until a base URL is set, then absolute", () => {
    expect(html).toContain('src="/images/manan-logo.png"');
    const hosted = renderEmail(
      { ...t, settings: { ...t.settings, imageBaseUrl: "https://cdn.test" } },
      { mode: "export" },
    );
    expect(hosted).toContain('src="https://cdn.test/images/manan-logo.png"');
    expect(hosted).not.toContain('src="/images');
  });
  it("escapes plain-text fields", () => {
    const evil = structuredClone(t);
    const h = evil.sections[1].cells[0].find((b) => b.type === "heading")!;
    if (h.type === "heading") h.text = `<img src=x onerror=alert(1)>`;
    const out = renderEmail(evil, { mode: "export" });
    expect(out).not.toContain("<img src=x");
    expect(out).toContain("&lt;img src=x");
  });
  it("keeps the HTML under the Gmail clipping limit", () => {
    expect(new TextEncoder().encode(html).length).toBeLessThan(100 * 1024);
  });
});

describe("renderEmail (canvas)", () => {
  it("adds block ids, editable markers and selection", () => {
    const first = t.sections[1];
    const heading = first.cells[0].find((b) => b.type === "heading")!;
    const html = renderEmail(t, { mode: "canvas", selectedId: heading.id });
    expect(html).toContain(`data-block-id="${heading.id}" data-selected="true"`);
    expect(html).toContain('data-editable="plain" data-field="text" contenteditable="true"');
    expect(html).toContain(`data-section-id="${first.id}"`);
  });
  it("maps image sources through resolveSrc", () => {
    const html = renderEmail(t, {
      mode: "canvas",
      resolveSrc: (s) => `blob:${s}`,
    });
    expect(html).toContain('src="blob:/images/manan-logo.png"');
  });
});
