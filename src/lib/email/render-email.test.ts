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
    expect(html).toContain("Consulting with patients online, through Manan Wellness");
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
    expect(html).toContain('src="https://mananwellness.com/template/icons/chat.png"');
    expect(html).not.toContain('src="/images');
  });
  it("uses the SVG art hosted on the website", () => {
    const names = ["illustration1", "img_consultation", "img_prescription", "img_scheduling", "img_health_records"];
    for (const name of names) {
      expect(html).toContain(`src="https://mananwellness.com/template/${name}.svg"`);
    }
  });
  it("leaves local images relative when no base URL is set, and honours a custom one", () => {
    const bare = renderEmail({ ...t, settings: { ...t.settings, imageBaseUrl: "" } }, { mode: "export" });
    expect(bare).toContain('src="/images/manan-mark-green.png"');
    const hosted = renderEmail(
      { ...t, settings: { ...t.settings, imageBaseUrl: "https://cdn.test/" } },
      { mode: "export" },
    );
    expect(hosted).toContain('src="https://cdn.test/manan-mark-green.png"');
  });
  it("links the buttons to the onboarding guide and WhatsApp", () => {
    expect(html).toContain('href="https://mananwellness.com/blog/doctor-onboarding-guide"');
    expect(html).toContain('href="https://wa.me/918269119798"');
    expect(html).toContain("WhatsApp: +91 82691 19798");
  });
  it("renders rounded sections and the brand mark", () => {
    expect(html).toContain("border-radius:24px 24px 0px 0px");
    expect(html).toContain("border-radius:0px 0px 24px 24px");
    expect(html).toContain("Manan Wellness</span>");
  });
  it("alternates the feature rows on desktop but keeps the picture first for mobile", () => {
    const rows = t.sections.filter((s) => s.name.startsWith("Feature "));
    expect(rows.map((s) => Boolean(s.style.reverse))).toEqual([false, true, false, true]);
    expect(rows.every((s) => s.cells[0][0].type === "image")).toBe(true);
    expect(html.match(/<table [^>]*dir="rtl"/g)).toHaveLength(2);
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
