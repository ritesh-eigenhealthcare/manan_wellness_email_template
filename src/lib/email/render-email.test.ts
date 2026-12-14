import { describe, expect, it } from "vitest";
import { createDoctorInvitation } from "@/lib/template/doctor-invitation";
import { renderEmail } from "./render-email";

const t = createDoctorInvitation();
const section = (name: string) => t.sections.find((s) => s.name === name)!;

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
    expect(html).toContain('bgcolor="#34A853"');
  });
  it("renders the hidden preheader", () => {
    expect(html).toContain("mso-hide:all");
  });
  it("stacks columns on mobile", () => {
    expect(html).toContain("@media only screen and (max-width:480px)");
    expect(html).toContain('class="stack');
  });
  it("points local images at the deployed site by default", () => {
    expect(html).toContain('src="https://manan-wellness-email-template.vercel.app/images/illustration-manan.png"');
    expect(html).toContain('src="https://manan-wellness-email-template.vercel.app/images/icons/mic.png"');
    expect(html).not.toContain('src="/images');
  });
  it("leaves local images relative when no base URL is set, and honours a custom one", () => {
    const bare = renderEmail({ ...t, settings: { ...t.settings, imageBaseUrl: "" } }, { mode: "export" });
    expect(bare).toContain('src="/images/manan-mark-green.png"');
    const hosted = renderEmail(
      { ...t, settings: { ...t.settings, imageBaseUrl: "https://cdn.test/" } },
      { mode: "export" },
    );
    expect(hosted).toContain('src="https://cdn.test/images/manan-mark-green.png"');
  });
  it("links the buttons to the onboarding guide and WhatsApp", () => {
    expect(html).toContain('href="https://mananwellness-alpha.web.app/blog/doctor-onboarding-guide"');
    expect(html).toContain('href="https://wa.me/918269119798"');
    expect(html).toContain("WhatsApp: +91 82691 19798");
  });
  it("renders the eyebrow, rounded sections, brand mark and icon badges", () => {
    expect(html).toContain("text-transform:uppercase");
    expect(html).toContain("border-radius:24px 24px 0px 0px");
    expect(html).toContain("border-radius:0px 0px 24px 24px");
    expect(html).toContain("Manan Wellness</span>");
    expect(html).toContain('width="48" height="48" bgcolor="#F0F3F6"');
  });
  it("centres the top bar text when there is no link", () => {
    expect(html).not.toContain("View in browser");
    expect(html).toContain("text-align:center;");
  });
  it("escapes plain-text fields", () => {
    const evil = structuredClone(t);
    const h = evil.sections.find((s) => s.name === "Hero")!.cells[0].find((b) => b.type === "heading")!;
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
    const first = section("Hero");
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
    expect(html).toContain('src="blob:/images/manan-mark-green.png"');
  });
});
